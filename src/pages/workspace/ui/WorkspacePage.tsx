import { useEffect } from "react";
import { Container, Box } from "@mui/material";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { WorkspaceKPI } from "./WorkspaceKPI";
import { DriverRouteList } from "../../../features/driver-route-list/ui/DriverRouteList";

export const WorkspacePage = () => {
  useEffect(() => {
    document.title = "Driver Workspace | Logistics Dispatch Console";
  }, []);

  return (
    <Box component="main" sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 4 }}>
      <WorkspaceHeader />
      <Container maxWidth="lg" sx={{ my: 3 }}>
        <WorkspaceKPI />
        <DriverRouteList />
      </Container>
    </Box>
  );
};
