import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  Stack,
  Divider,
  Grid,
} from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import {
  DndContext,
  DragOverlay,
  useDroppable,
  closestCenter,
  rectIntersection,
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
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import {
  assignShipment,
  reorderShipments,
  reorderUnassignedShipments,
} from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";

type ContainerId = "unassigned" | "active";

const UNASSIGNED_DROP_ID = "unassigned-container";
const ACTIVE_DROP_ID = "active-container";
const DEFAULT_DRIVER_UID = "driver-default-uid";

interface DispatchCardProps {
  shipment: Shipment;
  containerId: ContainerId;
}

const DispatchCard = ({ shipment, containerId }: DispatchCardProps) => (
  <Paper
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
        component="span"
        sx={{
          display: "flex",
          alignItems: "center",
          color: "text.secondary",
        }}
      >
        <DragIndicatorIcon fontSize="small" />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
          {shipment.trackingId} • {shipment.recipient.firstName}{" "}
          {shipment.recipient.lastName}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {shipment.recipient.address}, {shipment.recipient.city}
        </Typography>
      </Box>
    </Box>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
      <Chip
        label={
          containerId === "unassigned" ? shipment.priority : shipment.status
        }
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

const SortableDispatchItem = ({ shipment, containerId }: DispatchCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: shipment.id,
    data: { containerId, shipment },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <Box ref={setNodeRef} style={style} role="listitem">
      <Paper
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
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}
        >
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
              {shipment.trackingId} • {shipment.recipient.firstName}{" "}
              {shipment.recipient.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap>
              {shipment.recipient.address}, {shipment.recipient.city}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}
        >
          <Chip
            label={
              containerId === "unassigned" ? shipment.priority : shipment.status
            }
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
    </Box>
  );
};

interface DroppablePoolProps {
  id: string;
  containerId: ContainerId;
  headingId: string;
  title: string;
  countColor: "warning" | "success";
  emptyText: string;
  shipments: Shipment[];
}

const DroppablePool = ({
  id,
  containerId,
  headingId,
  title,
  countColor,
  emptyText,
  shipments,
}: DroppablePoolProps) => {
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: { containerId },
  });

  return (
    <Paper
      ref={setNodeRef}
      id={id}
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: isOver ? "primary.main" : "divider",
        bgcolor: isOver ? "action.hover" : "background.paper",
        minHeight: 350,
        maxHeight: 450,
        overflowY: "auto",
        transition: "border-color 150ms ease, background-color 150ms ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          id={headingId}
          variant="subtitle1"
          component="h3"
          sx={{ fontWeight: 600 }}
        >
          {title}
        </Typography>
        <Chip
          label={shipments.length}
          color={countColor}
          size="small"
          aria-live="polite"
          aria-atomic="true"
        />
      </Box>
      <Divider sx={{ mb: 2 }} />
      {shipments.length === 0 ? (
        <Box
          sx={{
            minHeight: 240,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px dashed",
            borderColor: isOver ? "primary.main" : "divider",
            borderRadius: 2,
            px: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center" }}
          >
            {emptyText}
          </Typography>
        </Box>
      ) : (
        <SortableContext
          items={shipments.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <Stack spacing={2} role="list" aria-label={`${title} list`}>
            {shipments.map((shipment) => (
              <SortableDispatchItem
                key={shipment.id}
                shipment={shipment}
                containerId={containerId}
              />
            ))}
          </Stack>
        </SortableContext>
      )}
    </Paper>
  );
};

export const AdminDispatchBoard = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector((state) => state.shipments.items);
  const targetDriverId = DEFAULT_DRIVER_UID;

  const [activeId, setActiveId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const unassignedPool = shipments
    .filter((s) => s.status === "Unassigned" || !s.assignedDriverId)
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const activeQueue = shipments
    .filter((s) => s.status !== "Unassigned" && Boolean(s.assignedDriverId))
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const collisionDetectionStrategy: CollisionDetection = (args) => {
    const rectIntersections = rectIntersection(args);
    if (rectIntersections.length > 0) {
      return rectIntersections;
    }
    return closestCenter(args);
  };

  const resolveContainer = (
    id: string,
    dataContainerId?: unknown,
    fallbackItem?: Shipment,
  ): ContainerId | null => {
    if (dataContainerId === "unassigned" || dataContainerId === "active") {
      return dataContainerId;
    }
    if (id === UNASSIGNED_DROP_ID) return "unassigned";
    if (id === ACTIVE_DROP_ID) return "active";
    if (unassignedPool.some((s) => s.id === id)) return "unassigned";
    if (activeQueue.some((s) => s.id === id)) return "active";
    if (fallbackItem) {
      return fallbackItem.status === "Unassigned" ||
        !fallbackItem.assignedDriverId
        ? "unassigned"
        : "active";
    }
    return null;
  };

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveId(id);
    const item = shipments.find((s) => s.id === id);
    if (item) {
      setAnnouncement(
        `Grabbed shipment ${item.trackingId}. Use arrow keys to reorder or move between container pools, Space or Enter to drop, Escape to cancel.`,
      );
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setAnnouncement("Drag cancelled.");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) {
      setAnnouncement("Drag cancelled.");
      return;
    }

    const activeIdStr = String(active.id);
    const overIdStr = String(over.id);

    const activeItem = shipments.find((s) => s.id === activeIdStr);
    if (!activeItem) return;

    const sourceContainer = resolveContainer(
      activeIdStr,
      active.data.current?.containerId,
      activeItem,
    );
    const targetContainer = resolveContainer(
      overIdStr,
      over.data.current?.containerId,
    );

    if (!sourceContainer || !targetContainer) return;

    if (sourceContainer === "unassigned" && targetContainer === "active") {
      const updatedActiveItem: Shipment = {
        ...activeItem,
        assignedDriverId: targetDriverId,
        status: "Out for Delivery",
      };

      const filteredActive = activeQueue.filter((s) => s.id !== activeIdStr);
      const overIndex = filteredActive.findIndex((s) => s.id === overIdStr);
      const nextActive =
        overIndex !== -1
          ? [
              ...filteredActive.slice(0, overIndex),
              updatedActiveItem,
              ...filteredActive.slice(overIndex),
            ]
          : [...filteredActive, updatedActiveItem];

      dispatch(
        assignShipment({
          id: activeIdStr,
          assignedDriverId: targetDriverId,
          status: "Out for Delivery",
        }),
      );
      dispatch(
        reorderShipments({ driverId: targetDriverId, newOrder: nextActive }),
      );
      setAnnouncement(
        `Assigned shipment ${activeItem.trackingId} to active driver queue.`,
      );
      return;
    }

    if (sourceContainer === "active" && targetContainer === "unassigned") {
      const updatedUnassignedItem: Shipment = {
        ...activeItem,
        assignedDriverId: null,
        status: "Unassigned",
      };

      const filteredUnassigned = unassignedPool.filter(
        (s) => s.id !== activeIdStr,
      );
      const overIndex = filteredUnassigned.findIndex((s) => s.id === overIdStr);
      const nextUnassigned =
        overIndex !== -1
          ? [
              ...filteredUnassigned.slice(0, overIndex),
              updatedUnassignedItem,
              ...filteredUnassigned.slice(overIndex),
            ]
          : [...filteredUnassigned, updatedUnassignedItem];

      dispatch(
        assignShipment({
          id: activeIdStr,
          assignedDriverId: null,
          status: "Unassigned",
        }),
      );
      dispatch(reorderUnassignedShipments({ newOrder: nextUnassigned }));
      setAnnouncement(
        `Unassigned shipment ${activeItem.trackingId} back to unassigned pool.`,
      );
      return;
    }

    if (sourceContainer === "unassigned" && targetContainer === "unassigned") {
      const oldIndex = unassignedPool.findIndex((s) => s.id === activeIdStr);
      const newIndex = unassignedPool.findIndex((s) => s.id === overIdStr);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const nextOrder = arrayMove(unassignedPool, oldIndex, newIndex);
        dispatch(reorderUnassignedShipments({ newOrder: nextOrder }));
        setAnnouncement(
          `Reordered unassigned shipment ${activeItem.trackingId}.`,
        );
      }
      return;
    }

    if (sourceContainer === "active" && targetContainer === "active") {
      const oldIndex = activeQueue.findIndex((s) => s.id === activeIdStr);
      const newIndex = activeQueue.findIndex((s) => s.id === overIdStr);
      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const nextOrder = arrayMove(activeQueue, oldIndex, newIndex);
        dispatch(
          reorderShipments({ driverId: targetDriverId, newOrder: nextOrder }),
        );
        setAnnouncement(`Reordered active shipment ${activeItem.trackingId}.`);
      }
    }
  };

  const activeShipment = activeId
    ? shipments.find((s) => s.id === activeId)
    : undefined;
  const activeContainer: ContainerId =
    activeShipment &&
    (activeShipment.status === "Unassigned" || !activeShipment.assignedDriverId)
      ? "unassigned"
      : "active";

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
      <Box
        component="p"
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
        {announcement}
      </Box>
      <Box
        component="p"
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
      >
        Drag shipments between pool and driver queue to assign, unassign, or
        reorder.
      </Box>
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetectionStrategy}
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
            <DroppablePool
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
            <DroppablePool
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
