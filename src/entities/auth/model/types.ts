// Auth domain types shared across the app.
export type UserRole = "admin" | "driver";

export interface AuthUser {
  uid: string;
  email: string | null;
  role: UserRole;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
