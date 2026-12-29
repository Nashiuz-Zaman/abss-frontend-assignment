import { useState } from "react";
import {
  TextField,
  Button,
  CircularProgress,
  Alert,
  Typography,
  Stack,
  Paper,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../../../entities/auth/model/slice";
import type { RootState } from "../../../../app/store";
import type { AppDispatch } from "../../../../app/store";
import type { UserRole } from "../../../../entities/auth/model/types";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);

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

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      dispatch(login({ email, password }));
    }
  };

  const fillDemo = (role: UserRole) => {
    setEmail(role === "admin" ? "admin@dispatch.demo" : "driver@dispatch.demo");
    setPassword("password123");
  };

  return (
    <Paper elevation={2} sx={{ p: 4, maxWidth: 400, width: "100%" }}>
      <Typography variant="h5" sx={{ mb: 3, textAlign: "center" }}>
        Log In
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!emailError}
            helperText={emailError}
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!passwordError}
            helperText={passwordError}
            fullWidth
          />

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>

          <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
            <Button size="small" onClick={() => fillDemo("admin")}>
              Demo Admin
            </Button>
            <Button size="small" onClick={() => fillDemo("driver")}>
              Demo Driver
            </Button>
          </Stack>
        </Stack>
      </form>
    </Paper>
  );
};
