import { useEffect } from "react";
import { Container, Box } from "@mui/material";
import { AdminHeader } from "./AdminHeader";
import { AdminDispatchBoard } from "./AdminDispatchBoard";
import { AdminShipmentTable } from "./AdminShipmentTable";

export const AdminPage = () => {
  useEffect(() => {
    document.title = "Dispatch Manager Console | Admin";

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.setAttribute("name", "robots");
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute("content", "noindex, nofollow");

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", "Manage unassigned shipment pools, assign driver routes, and monitor master shipment dispatch data.");
  }, []);

  return (
    <Box component="main" sx={{ minHeight: "100vh", bgcolor: "background.default", pb: 4 }} role="main" aria-label="Dispatch Manager Console">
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
  );
};
