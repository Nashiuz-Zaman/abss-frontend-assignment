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
        <AdminHeader />
        <Container maxWidth="xl" sx={{ my: 3 }}>
          <AdminDispatchBoard />
          <AdminShipmentTable />
        </Container>
      </Box>
    </>
  );
};
