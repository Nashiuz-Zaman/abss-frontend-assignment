export type UserRole = 'admin' | 'user';

export interface AuthState {
  user: {
    uid: string;
    email: string | null;
    role: UserRole;
  } | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
