import { Container, Box } from "@mui/material";
import { AdminHeader } from "./AdminHeader";
import { AdminDispatchBoard } from "./AdminDispatchBoard";
import { AdminShipmentTable } from "./AdminShipmentTable";

export const AdminPage = () => {
  return (
    <>
      <title>Dispatch Manager Console | Logistics Dispatch Console</title>
      <meta
        name="description"
        content="Manage unassigned shipment pools, assign driver routes, and monitor master shipment dispatch data."
      />
      <Box component="main" sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 4 }}>
        <Box component="header">
          <AdminHeader />
        </Box>
        <Container maxWidth="xl" component="section" aria-label="Dispatch Management Overview" sx={{ my: 3 }}>
          <Box component="h1" sx={{ position: "absolute", width: 1, height: 1, p: 0, m: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }}>
            Dispatch Manager Console
          </Box>
          <AdminDispatchBoard />
          <AdminShipmentTable />
        </Container>
      </Box>
    </>
  );
};
