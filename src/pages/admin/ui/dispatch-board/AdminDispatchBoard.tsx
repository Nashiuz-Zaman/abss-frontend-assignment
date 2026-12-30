import { Box, Grid, Typography } from "@mui/material";
import { DndContext, DragOverlay } from "@dnd-kit/core";
import {
  ACTIVE_DROP_ID,
  UNASSIGNED_DROP_ID,
} from "../../model/dispatchBoard";
import { useDispatchBoard } from "../../model/useDispatchBoard";
import { DispatchCard } from "./DispatchCard";
import { DroppableShipmentPool } from "./DroppableShipmentPool";

// Drag-and-drop board with the unassigned pool and the active driver queue.
export const AdminDispatchBoard = () => {
  const {
    unassignedPool,
    activeQueue,
    activeShipment,
    activeContainer,
    announcement,
    sensors,
    collisionDetection,
    handleDragStart,
    handleDragCancel,
    handleDragEnd,
  } = useDispatchBoard();

  return (
    <Box
      component="section"
      aria-labelledby="dispatch-center-heading"
      sx={{ mb: 4 }}
    >
      <Typography
        id="dispatch-center-heading"
        variant="h6"
        component="h2"
        sx={{ fontWeight: 700, mb: 2 }}
      >
        Dispatcher Control Center
      </Typography>
      {/* Visually hidden live region that announces drag results. */}
      <Box
        component="p"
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
        {announcement}
      </Box>
      <Box
        component="p"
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
      >
        Drag shipments between pool and driver queue to assign, unassign, or
        reorder.
      </Box>
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragCancel={handleDragCancel}
        onDragEnd={handleDragEnd}
      >
        <Grid container spacing={3}>
          <Grid
            size={{ xs: 12, md: 6 }}
            component="section"
            aria-labelledby="unassigned-pool-heading"
          >
            <DroppableShipmentPool
              id={UNASSIGNED_DROP_ID}
              containerId="unassigned"
              headingId="unassigned-pool-heading"
              title="Unassigned Shipments Pool"
              countColor="warning"
              emptyText="All shipments have been assigned. Drag shipments here to unassign."
              shipments={unassignedPool}
            />
          </Grid>

          <Grid
            size={{ xs: 12, md: 6 }}
            component="section"
            aria-labelledby="active-queue-heading"
          >
            <DroppableShipmentPool
              id={ACTIVE_DROP_ID}
              containerId="active"
              headingId="active-queue-heading"
              title="Active Driver Queue (driver@dispatch.demo)"
              countColor="success"
              emptyText="No active shipments assigned. Drag shipments here from the pool to assign."
              shipments={activeQueue}
            />
          </Grid>
        </Grid>

        {/* Floating card that follows the pointer while dragging. */}
        <DragOverlay>
          {activeShipment ? (
            <DispatchCard
              shipment={activeShipment}
              containerId={activeContainer}
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </Box>
  );
};
