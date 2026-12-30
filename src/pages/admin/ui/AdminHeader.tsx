import { AppBar, Toolbar, Typography, Button, Box, Chip } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import { logout } from "../../../entities/auth/model/slice";
import { useNavigate } from "react-router-dom";

export const AdminHeader = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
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
      <Toolbar sx={{ justifyContent: "space-between" }} aria-label="Admin Navigation Bar">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <LocalShippingIcon color="primary" />
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            DispatchFlow Console
          </Typography>
          <Chip
            label="Admin: Dispatch Manager"
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="body2" color="text.secondary">
            {user?.email || "admin@dispatch.demo"}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            aria-label="Logout"
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
