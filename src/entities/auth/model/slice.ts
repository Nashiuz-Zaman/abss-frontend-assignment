import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "../../../shared/config/firebase";
import type { AuthState, AuthUser, UserRole } from "./types";

// Turn Firebase auth error codes into friendly messages for the login form.
function getAuthErrorMessage(err: unknown): string {
  if (err instanceof FirebaseError) {
    switch (err.code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Invalid email or password.";
      case "auth/too-many-requests":
        return "Too many failed attempts. Please try again later.";
      case "auth/network-request-failed":
        return "Network error. Check your connection and try again.";
      default:
        return "Unable to sign in. Please try again.";
    }
  }
  return "Login failed.";
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: true, // start loading until onAuthStateChanged fires
  error: null,
};

// Signs in with Firebase and derives a role from the email address.
export const login = createAsyncThunk<
  AuthUser,
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const normalizedEmail = (userCredential.user.email ?? email).toLowerCase();
    const role: UserRole = normalizedEmail.includes("admin")
      ? "admin"
      : "driver";

    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email ?? email,
      role,
    };
  } catch (err) {
    return rejectWithValue(getAuthErrorMessage(err));
  }
});

// Ends the Firebase session; the auth listener also clears Redux state.
export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await signOut(auth);
    } catch {
      return rejectWithValue("Unable to sign out. Please try again.");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Dismiss any leftover login error.
    clearAuthError(state) {
      state.error = null;
    },
    // Called by the Firebase auth listener on app start and sign-in changes.
    setAuthState(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
      state.isAuthenticated = action.payload !== null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    // Track loading and errors for the login/logout thunks.
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message ?? "Login failed.";
      })
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? action.error.message ?? "Logout failed.";
      });
  },
});

export const { clearAuthError, setAuthState } = authSlice.actions;
export default authSlice.reducer;
