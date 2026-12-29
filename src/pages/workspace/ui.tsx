import { Container } from "@mui/material";
import { WorkspaceKPI } from "./ui/WorkspaceKPI";
import { DriverRouteList } from "../../features/driver-route-list/ui/DriverRouteList";

export const WorkspacePage = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <WorkspaceKPI />
      <DriverRouteList />
    </Container>
  );
};
