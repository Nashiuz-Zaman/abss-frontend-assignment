import { AppBar, Toolbar, Typography, Button, Box, Chip } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import { logout } from "../../../entities/auth/model/slice";
import { useNavigate } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// Admin console top bar with account info and logout.
export const AdminHeader = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  // Sign out and return to the login screen.
  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar
      position="sticky"
      component="header"
      role="banner"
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
      <Toolbar
        sx={{ px: { xs: 2, md: 4 }, justifyContent: "space-between", gap: 2 }}
        aria-label="Admin Navigation Bar"
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            minWidth: 0,
            flexGrow: 1,
          }}
        >
          <LocalShippingIcon
            color="primary"
            aria-hidden="true"
            sx={{ fontSize: { xs: 24, sm: 28 }, flexShrink: 0 }}
          />
          <Typography
            variant="h6"
            component="h1"
            sx={{
              fontWeight: 700,
              letterSpacing: "-0.5px",
              fontSize: { xs: "1rem", sm: "1.25rem" },
              minWidth: 0,
            }}
            noWrap
          >
            Dispatch Manager Console
          </Typography>
          <Chip
            label="Admin"
            size="small"
            color="primary"
            variant="outlined"
            sx={{ display: { xs: "none", md: "inline-flex" } }}
          />
        </Box>

        {/* Signed-in admin email, role, and logout button. */}
        {user && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1.5, sm: 2.5 },
              flexShrink: 0,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                minWidth: 0,
              }}
            >
              <AccountCircleIcon
                color="action"
                aria-hidden="true"
                sx={{ flexShrink: 0 }}
              />
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 500,
                  display: { xs: "none", sm: "block" },
                  minWidth: 0,
                }}
                noWrap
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
              aria-label="Logout from admin console"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                borderColor: "divider",
                flexShrink: 0,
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
