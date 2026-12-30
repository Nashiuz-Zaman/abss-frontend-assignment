import { Box, Paper, Typography } from "@mui/material";
import { useShipmentTable } from "../../model/useShipmentTable";
import { ShipmentDataTable } from "./ShipmentDataTable";
import { ShipmentManifestDialog } from "./ShipmentManifestDialog";
import { ShipmentTableFilters } from "./ShipmentTableFilters";

// Master shipment table section: filters, data table, and manifest dialog.
export const AdminShipmentTable = () => {
  const {
    shipments,
    filteredShipments,
    cities,
    filters,
    selectedShipment,
    expandedShipmentIds,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setCityFilter,
    changePriority,
    changeStatus,
    toggleManifestRow,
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
      {/* Screen-reader summary of how many rows are showing. */}
      <Box
        component="span"
        sx={{
          position: "absolute",
          width: "1px",
          height: "1px",
          p: 0,
          m: "-1px",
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
        expandedShipmentIds={expandedShipmentIds}
        onPriorityChange={changePriority}
        onStatusChange={changeStatus}
        onToggleManifest={toggleManifestRow}
        onViewManifest={openManifest}
      />

      <ShipmentManifestDialog
        shipment={selectedShipment}
        onClose={closeManifest}
      />
    </Paper>
  );
};
