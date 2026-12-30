import { useState } from "react";
import { Box, Paper, Typography, Chip, Stack, Divider, Grid } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import { assignShipment, reorderShipments, reorderUnassignedShipments } from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import {
  DndContext,
  DragOverlay,
  useDroppable,
  closestCenter,
  pointerWithin,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type CollisionDetection,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const SortableDispatchItem = ({ shipment, containerId }: { shipment: Shipment; containerId: string }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: shipment.id,
    data: { containerId, shipment },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <Paper
      ref={setNodeRef}
      style={style}
      elevation={0}
      sx={{
        p: 2,
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        bgcolor: "background.paper",
        cursor: "default",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
        <Box
          {...attributes}
          {...listeners}
          role="button"
          aria-label={`Drag shipment ${shipment.trackingId}`}
          tabIndex={0}
          sx={{
            cursor: "grab",
            display: "flex",
            alignItems: "center",
            color: "text.secondary",
            outline: "none",
            "&:active": { cursor: "grabbing" },
          }}
        >
          <DragIndicatorIcon fontSize="small" />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
            {shipment.trackingId} • {shipment.recipient.firstName} {shipment.recipient.lastName}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {shipment.recipient.address}, {shipment.recipient.city}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
        <Chip
          label={containerId === "unassigned" ? shipment.priority : shipment.status}
          size="small"
          color={
            containerId === "unassigned"
              ? shipment.priority === "Fragile"
                ? "error"
                : shipment.priority === "Express"
                ? "warning"
                : "default"
              : shipment.status === "Delivered"
              ? "success"
              : "info"
          }
        />
      </Box>
    </Paper>
  );
};

export const AdminDispatchBoard = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector((state) => state.shipments.items);
  const [activeId, setActiveId] = useState<string | null>(null);

  const { setNodeRef: setUnassignedDropRef } = useDroppable({
    id: "unassigned-container",
  });
  const { setNodeRef: setActiveDropRef } = useDroppable({
    id: "active-container",
  });

  const unassignedPool = shipments
    .filter((s) => s.status === "Unassigned" || !s.assignedDriverId)
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const activeQueue = shipments
    .filter((s) => s.status !== "Unassigned" && s.assignedDriverId)
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const collisionDetectionStrategy: CollisionDetection = (args) => {
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) {
      return pointerCollisions;
    }
    return closestCenter(args);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeIdStr = String(active.id);
    const overIdStr = String(over.id);

    const activeItem = shipments.find((s) => s.id === activeIdStr);
    if (!activeItem) return;

    const isSourceUnassigned = activeItem.status === "Unassigned" || !activeItem.assignedDriverId;
    const targetContainer = over.data.current?.containerId as string | undefined;

    const isOverUnassigned =
      targetContainer === "unassigned" ||
      unassignedPool.some((s) => s.id === overIdStr) ||
      overIdStr === "unassigned-container";
    const isOverActive =
      targetContainer === "active" ||
      activeQueue.some((s) => s.id === overIdStr) ||
      overIdStr === "active-container";

    if (isSourceUnassigned && isOverActive) {
      dispatch(
        assignShipment({
          id: activeIdStr,
          assignedDriverId: "driver-default-uid",
          status: "Out for Delivery",
        })
      );
      const overIndex = activeQueue.findIndex((s) => s.id === overIdStr);
      const updatedActive = [...activeQueue];
      const activeIdx = updatedActive.findIndex((s) => s.id === activeIdStr);
      if (activeIdx !== -1) updatedActive.splice(activeIdx, 1);

      if (overIndex !== -1) {
        updatedActive.splice(overIndex, 0, activeItem);
      } else {
        updatedActive.push(activeItem);
      }
      dispatch(reorderShipments({ driverId: "driver-default-uid", newOrder: updatedActive }));
    } else if (!isSourceUnassigned && isOverUnassigned) {
      dispatch(
        assignShipment({
          id: activeIdStr,
          assignedDriverId: null,
          status: "Unassigned",
        })
      );
      const overIndex = unassignedPool.findIndex((s) => s.id === overIdStr);
      const updatedUnassigned = [...unassignedPool];
      const activeIdx = updatedUnassigned.findIndex((s) => s.id === activeIdStr);
      if (activeIdx !== -1) updatedUnassigned.splice(activeIdx, 1);

      if (overIndex !== -1) {
        updatedUnassigned.splice(overIndex, 0, activeItem);
      } else {
        updatedUnassigned.push(activeItem);
      }
      dispatch(reorderUnassignedShipments({ newOrder: updatedUnassigned }));
    } else if (isSourceUnassigned && isOverUnassigned) {
      const oldIndex = unassignedPool.findIndex((s) => s.id === activeIdStr);
      const newIndex = unassignedPool.findIndex((s) => s.id === overIdStr);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newOrder = arrayMove(unassignedPool, oldIndex, newIndex);
        dispatch(reorderUnassignedShipments({ newOrder }));
      }
    } else if (!isSourceUnassigned && isOverActive) {
      const oldIndex = activeQueue.findIndex((s) => s.id === activeIdStr);
      const newIndex = activeQueue.findIndex((s) => s.id === overIdStr);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newOrder = arrayMove(activeQueue, oldIndex, newIndex);
        dispatch(reorderShipments({ driverId: "driver-default-uid", newOrder }));
      }
    }
  };

  return (
    <Box component="section" aria-labelledby="dispatch-center-heading" sx={{ mb: 4 }}>
      <Typography id="dispatch-center-heading" variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
        Dispatcher Control Center • Drag shipments between pool and driver queue to assign/unassign or reorder.
      </Typography>
      <DndContext sensors={sensors} collisionDetection={collisionDetectionStrategy} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <Grid container spacing={3}>
          {/* Unassigned Pool */}
          <Grid size={{ xs: 12, md: 6 }} component="section" aria-labelledby="unassigned-pool-heading">
            <Paper
              ref={setUnassignedDropRef}
              id="unassigned-container"
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                minHeight: 350,
                maxHeight: 450,
                overflowY: "auto",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography id="unassigned-pool-heading" variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
                  Unassigned Shipments Pool
                </Typography>
                <Chip label={unassignedPool.length} color="warning" size="small" aria-live="polite" aria-atomic="true" />
              </Box>
              <Divider sx={{ mb: 2 }} />
              {unassignedPool.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
                  All shipments have been assigned. Drag shipments here to unassign.
                </Typography>
              ) : (
                <SortableContext items={unassignedPool.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                  <Stack spacing={2} role="list" aria-label="Unassigned shipments list">
                    {unassignedPool.map((shipment: Shipment) => (
                      <SortableDispatchItem key={shipment.id} shipment={shipment} containerId="unassigned" />
                    ))}
                  </Stack>
                </SortableContext>
              )}
            </Paper>
          </Grid>

          {/* Active Driver Queue */}
          <Grid size={{ xs: 12, md: 6 }} component="section" aria-labelledby="active-queue-heading">
            <Paper
              ref={setActiveDropRef}
              id="active-container"
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                minHeight: 350,
                maxHeight: 450,
                overflowY: "auto",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography id="active-queue-heading" variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
                  Active Driver Queue (driver@dispatch.demo)
                </Typography>
                <Chip label={activeQueue.length} color="success" size="small" aria-live="polite" aria-atomic="true" />
              </Box>
              <Divider sx={{ mb: 2 }} />
              {activeQueue.length === 0 ? (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
                  No active shipments assigned. Drag shipments here from the pool to assign.
                </Typography>
              ) : (
                <SortableContext items={activeQueue.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                  <Stack spacing={2} role="list" aria-label="Active driver queue shipments list">
                    {activeQueue.map((shipment: Shipment) => (
                      <SortableDispatchItem key={shipment.id} shipment={shipment} containerId="active" />
                    ))}
                  </Stack>
                </SortableContext>
              )}
            </Paper>
          </Grid>
        </Grid>
        <DragOverlay>
          {activeId ? (
            <SortableDispatchItem
              shipment={shipments.find((s) => s.id === activeId)!}
              containerId={unassignedPool.some((s) => s.id === activeId) ? "unassigned" : "active"}
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </Box>
  );
};
