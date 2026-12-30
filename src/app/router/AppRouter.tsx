import type { ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import { WorkspacePage } from "../../pages/workspace/ui/WorkspacePage";
import { LoginPage } from "../../pages/login/ui/LoginPage";
import { AdminPage } from "../../pages/admin/ui/AdminPage";

// Gate routes behind auth, and optionally restrict them to specific roles.
const ProtectedRoute = ({
  children,
  roles,
}: {
  children: ReactNode;
  roles?: string[];
}) => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth,
  );

  // Send guests to login and wrong-role users back to their workspace.
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && user && !roles.includes(user.role))
    return <Navigate to="/workspace" replace />;

  return children;
};

// App routes: login, driver workspace, and the admin-only console.
export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/workspace"
          element={
            <ProtectedRoute>
              <WorkspacePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/workspace" replace />} />
      </Routes>
    </BrowserRouter>
  );
};
