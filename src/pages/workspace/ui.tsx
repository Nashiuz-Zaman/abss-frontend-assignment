import { Box, Container } from "@mui/material";
import { WorkspaceKPIs } from "../../widgets/workspace-kpi/ui";

export const WorkspacePage = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <WorkspaceKPIs />
      {/* TODO: DriverRouteList */}
    </Container>
  );
};
