import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../../../shared/config/firebase";
import type { AuthState, UserRole } from "./types";

const initialState: AuthState = {
  user: JSON.parse(localStorage.getItem("auth_user") || "null"),
  isAuthenticated: !!localStorage.getItem("auth_user"),
  loading: false,
  error: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }) => {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    // In a real app, you'd fetch the role from a database
    const role: UserRole = email.includes("admin") ? "admin" : "user";
    return {
      uid: userCredential.user.uid,
      email: userCredential.user.email,
      role,
    };
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await signOut(auth);
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        localStorage.setItem("auth_user", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Login failed";
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        localStorage.removeItem("auth_user");
      });
  },
});

export default authSlice.reducer;
