import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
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
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Chip,
  Collapse,
} from "@mui/material";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import type { RootState } from "../../../shared/types/redux";
import { reorderShipments } from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

const SortableShipmentItem = ({ shipment }: { shipment: Shipment }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: shipment.id });
  const [expanded, setExpanded] = useState(false);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card ref={setNodeRef} style={style} sx={{ mb: 1 }}>
      <CardContent
        sx={{
          display: "flex",
          alignItems: "center",
          p: 2,
          "&:last-child": { pb: 2 },
        }}
      >
        <Box {...attributes} {...listeners} sx={{ cursor: "grab", mr: 2 }}>
          <DragIndicatorIcon />
        </Box>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1">
            {shipment.trackingId} - {shipment.recipient.firstName}{" "}
            {shipment.recipient.lastName}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {shipment.recipient.address}
          </Typography>
        </Box>
        <Chip label={shipment.status} size="small" sx={{ mr: 1 }} />
        <IconButton onClick={() => setExpanded(!expanded)}>
          <ExpandMoreIcon />
        </IconButton>
      </CardContent>
      <Collapse in={expanded}>
        <CardContent sx={{ pt: 0 }}>
          <Typography variant="caption">
            Items: {shipment.items.length}
          </Typography>
        </CardContent>
      </Collapse>
    </Card>
  );
};

export const DriverRouteList = () => {
  const dispatch = useAppDispatch();
  const driverId = useAppSelector(
    (state: RootState) => state.auth.user?.uid || "",
  );
  const shipments = useAppSelector((state: RootState) =>
    state.shipments.items
      .filter((s) => s.assignedDriverId === driverId)
      .sort((a, b) => a.routeOrder - b.routeOrder),
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = shipments.findIndex((s) => s.id === active.id);
      const newIndex = shipments.findIndex((s) => s.id === over.id);
      const newOrder = arrayMove(shipments, oldIndex, newIndex);
      dispatch(reorderShipments({ driverId, newOrder }));
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={shipments.map((s) => s.id)}
        strategy={verticalListSortingStrategy}
      >
        {shipments.map((shipment) => (
          <SortableShipmentItem key={shipment.id} shipment={shipment} />
        ))}
      </SortableContext>
    </DndContext>
  );
};
