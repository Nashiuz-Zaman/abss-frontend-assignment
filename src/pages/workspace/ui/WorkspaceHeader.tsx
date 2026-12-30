import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import type { RootState } from "../../../shared/types/redux";
import { logout } from "../../../entities/auth/model/slice";
import { useNavigate } from "react-router-dom";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LogoutIcon from "@mui/icons-material/Logout";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// Top bar for the driver workspace with account info and logout.
export const WorkspaceHeader = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state: RootState) => state.auth.user);

  // Sign out, then send the user back to the login screen.
  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar
      component="header"
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: 4 } }}>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, flexGrow: 1 }}
        >
          <LocalShippingIcon color="primary" sx={{ fontSize: 28 }} />
          <Typography
            variant="h6"
            component="h1"
            sx={{ fontWeight: 700, letterSpacing: "-0.5px" }}
          >
            Driver Workspace
          </Typography>
        </Box>

        {/* Show the signed-in driver's email and role. */}
        {user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <AccountCircleIcon color="action" />
              <Typography
                variant="body2"
                sx={{ fontWeight: 500, display: { xs: "none", sm: "block" } }}
              >
                {user.email}{" "}
                <Box
                  component="span"
                  sx={{ color: "text.secondary", textTransform: "capitalize" }}
                >
                  ({user.role})
                </Box>
              </Typography>
            </Box>
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              aria-label="Logout from workspace"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                borderColor: "divider",
              }}
            >
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};
