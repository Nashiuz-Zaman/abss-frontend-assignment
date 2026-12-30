import { Box, Paper, Typography } from "@mui/material";
import { useShipmentTable } from "../../model/useShipmentTable";
import { ShipmentDataTable } from "./ShipmentDataTable";
import { ShipmentManifestDialog } from "./ShipmentManifestDialog";
import { ShipmentTableFilters } from "./ShipmentTableFilters";

export const AdminShipmentTable = () => {
  const {
    shipments,
    filteredShipments,
    cities,
    filters,
    selectedShipment,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setCityFilter,
    changePriority,
    changeStatus,
    openManifest,
    closeManifest,
  } = useShipmentTable();

  return (
    <Paper
      component="section"
      aria-labelledby="master-table-heading"
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Typography
        id="master-table-heading"
        variant="h6"
        component="h2"
        sx={{ fontWeight: 700, mb: 2 }}
      >
        Master Shipment Table
      </Typography>

      <ShipmentTableFilters
        filters={filters}
        cities={cities}
        onSearchChange={setSearchQuery}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onCityChange={setCityFilter}
      />
      <Box
        component="span"
        sx={{
          position: "absolute",
          width: 1,
          height: 1,
          p: 0,
          m: -1,
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
        aria-live="polite"
        aria-atomic="true"
      >
        Showing {filteredShipments.length} of {shipments.length} shipments
        matching filters.
      </Box>

      <ShipmentDataTable
        shipments={filteredShipments}
        onPriorityChange={changePriority}
        onStatusChange={changeStatus}
        onViewManifest={openManifest}
      />

      <ShipmentManifestDialog
        shipment={selectedShipment}
        onClose={closeManifest}
      />
    </Paper>
  );
};
