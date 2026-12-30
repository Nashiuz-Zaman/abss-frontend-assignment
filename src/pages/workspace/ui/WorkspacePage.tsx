import { Container, Box } from "@mui/material";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { WorkspaceKPI } from "./WorkspaceKPI";
import { DriverRouteList } from "../../../features/driver-route-list/ui/DriverRouteList";

// Driver workspace: header, KPI summary, and the sortable route list.
export const WorkspacePage = () => {
  return (
    <>
      <title>Driver Workspace | Logistics Dispatch Console</title>
      <meta
        name="description"
        content="Manage assigned routes, active shipments, and delivery metrics in your driver workspace dashboard."
      />
      <Box
        component="main"
        sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 4 }}
      >
        <WorkspaceHeader />
        <Container maxWidth="lg" sx={{ my: 3 }}>
          <WorkspaceKPI />
          <DriverRouteList />
        </Container>
      </Box>
    </>
  );
};
