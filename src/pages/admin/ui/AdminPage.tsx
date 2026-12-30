import { Container, Box } from "@mui/material";
import { AdminHeader } from "./AdminHeader";
import { AdminDispatchBoard } from "./dispatch-board/AdminDispatchBoard";
import { AdminShipmentTable } from "./shipment-table/AdminShipmentTable";

// Admin dashboard combining the dispatch board and master shipment table.
export const AdminPage = () => {
  return (
    <>
      <title>Dispatch Manager Console | Admin</title>
      <meta
        name="description"
        content="Manage unassigned shipment pools, assign driver routes, and monitor master shipment dispatch data."
      />

      <AdminHeader />
      <Box
        component="main"
        sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 4 }}
        role="main"
        aria-label="Dispatch Manager Console"
      >
        <Container
          maxWidth="xl"
          component="section"
          aria-label="Dispatch Management Overview"
          sx={{ my: 3 }}
        >
          <AdminDispatchBoard />
          <AdminShipmentTable />
        </Container>
      </Box>
    </>
  );
};
