import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  CircularProgress,
  Alert,
  Typography,
  Stack,
  Paper,
  InputAdornment,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../../../entities/auth/model/slice";
import type { RootState, AppDispatch } from "../../../../shared/types/redux";
import type { UserRole } from "../../../../entities/auth/model/types";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LoginIcon from "@mui/icons-material/Login";

// Email/password sign-in form with validation and demo credential shortcuts.
export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isAuthenticated, user, loading, error } = useSelector(
    (state: RootState) => state.auth,
  );

  // Once signed in, send each role to its home page.
  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === "admin" ? "/admin" : "/workspace");
    }
  }, [isAuthenticated, user, navigate]);

  // Simple client-side checks before attempting a Firebase login.
  const validate = () => {
    let isValid = true;
    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Email is required");
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Invalid email address");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      isValid = false;
    }

    return isValid;
  };

  // Submit only when the local fields pass validation.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      dispatch(login({ email, password }));
    }
  };

  // Prefill the shared demo credentials for the chosen role.
  const fillDemo = (role: UserRole) => {
    setEmail(
      role === "admin" ? "admin@dispatch.demo" : "driver@dispatch.demo",
    );
    setPassword("password123");
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 5 },
        maxWidth: 440,
        width: "100%",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 10px 40px rgba(0,0,0,0.04)",
      }}
    >
      <Stack spacing={1} sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, letterSpacing: "-0.5px" }}>
          Welcome Back
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Sign in to access your dispatch and delivery console
        </Typography>
      </Stack>

      {/* Show the friendly Firebase error message if login failed. */}
      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={2.5}>
          <TextField
            label="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!emailError}
            helperText={emailError}
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
                sx: { borderRadius: 2 },
              },
            }}
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!passwordError}
            helperText={passwordError}
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
                sx: { borderRadius: 2 },
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            startIcon={!loading && <LoginIcon />}
            aria-label="Sign in to your account"
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: 600,
              textTransform: "none",
              boxShadow: "0 4px 14px rgba(29, 78, 216, 0.3)",
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
          </Button>

          <Typography
            variant="caption"
            color="text.secondary"
            align="center"
            sx={{ mt: 1 }}
          >
            Quick Demo Credentials:
          </Typography>

          {/* Buttons that fill in the demo accounts so testing is quick. */}
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: "center" }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<SupervisorAccountIcon />}
              onClick={() => fillDemo("admin")}
              aria-label="Fill credentials for demo admin account"
              sx={{ borderRadius: 2, textTransform: "none", borderColor: "divider" }}
            >
              Demo Admin
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LocalShippingIcon />}
              onClick={() => fillDemo("driver")}
              aria-label="Fill credentials for demo driver account"
              sx={{ borderRadius: 2, textTransform: "none", borderColor: "divider" }}
            >
              Demo Driver
            </Button>
          </Stack>
        </Stack>
      </form>
    </Paper>
  );
};
