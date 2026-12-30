import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Box, Card, Typography } from "@mui/material";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import type { RootState } from "../../../shared/types/redux";
import { reorderShipments } from "../../../entities/shipment/model/slice";
import { selectDriverShipments } from "../../../entities/shipment/model/selectors";
import { SortableShipmentItem } from "./SortableShipmentItem";

// Driver's ordered delivery stops with drag-and-drop reordering.
export const DriverRouteList = () => {
  const dispatch = useAppDispatch();
  const driverId = useAppSelector(
    (state: RootState) => state.auth.user?.uid || "",
  );
  const shipments = useAppSelector((state: RootState) =>
    selectDriverShipments(state, driverId),
  );

  // Use separate mouse and touch sensors so touch drags don't compete with scrolling.
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Convert the drop into a new order and save it to Redux.
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = shipments.findIndex((s) => s.id === active.id);
      const newIndex = shipments.findIndex((s) => s.id === over.id);
      const newOrder = arrayMove(shipments, oldIndex, newIndex);
      dispatch(reorderShipments({ driverId, newOrder }));
    }
  };

  // Friendly empty state when no stops are assigned yet.
  if (shipments.length === 0) {
    return (
      <Card
        elevation={0}
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 3,
          border: "1px dashed",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          No Assigned Stops
        </Typography>
        <Typography variant="body2" color="text.secondary">
          You currently have no delivery stops assigned to your route. Please
          contact your Dispatch Manager.
        </Typography>
      </Card>
    );
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
        My Assigned Route Sequence (Drag & Drop to Reorder)
      </Typography>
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
    </Box>
  );
};
