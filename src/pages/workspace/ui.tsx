import { Container } from "@mui/material";
import { WorkspaceKPIs } from "../../widgets/workspace-kpi/ui";
import { DriverRouteList } from "../../features/driver-route-list/ui/DriverRouteList";

export const WorkspacePage = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <WorkspaceKPIs />
      <DriverRouteList />
    </Container>
  );
};
