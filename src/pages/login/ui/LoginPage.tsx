import { Container, Box } from "@mui/material";
import { LoginForm } from "../../../features/auth/login-form/ui/LoginForm";

// Centered sign-in screen.
export const LoginPage = () => {
  return (
    <>
      <title>Sign In | Logistics Dispatch Console</title>
      <meta
        name="description"
        content="Securely sign in to the Logistics Dispatch Console to manage shipments, routes, and fleet operations."
      />
      <Box
        component="main"
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          bgcolor: "background.default",
        }}
      >
        <Container maxWidth="sm" sx={{ display: "flex", justifyContent: "center" }}>
          <LoginForm />
        </Container>
      </Box>
    </>
  );
};
