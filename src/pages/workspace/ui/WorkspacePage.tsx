import { Container } from "@mui/material";
import { WorkspaceHeader } from "./WorkspaceHeader";
import { WorkspaceKPI } from "./WorkspaceKPI";
import { DriverRouteList } from "../../../features/driver-route-list/ui/DriverRouteList";

export const WorkspacePage = () => {
  return (
    <>
      <WorkspaceHeader />
      <Container maxWidth="lg" sx={{ mb: 4 }}>
        <WorkspaceKPI />
        <DriverRouteList />
      </Container>
    </>
  );
};
