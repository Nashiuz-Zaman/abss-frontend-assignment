import { useEffect } from "react";
import { Container, Box } from "@mui/material";
import { LoginForm } from "../../../features/auth/login-form/ui/LoginForm";

export const LoginPage = () => {
  useEffect(() => {
    document.title = "Sign In | Logistics Dispatch Console";
  }, []);

  return (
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
  );
};
