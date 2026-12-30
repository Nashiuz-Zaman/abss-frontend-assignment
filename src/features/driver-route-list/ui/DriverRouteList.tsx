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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Divider,
  Stack,
} from "@mui/material";
import { useState } from "react";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../shared/lib/redux/hooks";
import type { RootState } from "../../../shared/types/redux";
import {
  reorderShipments,
  updateShipmentStatus,
} from "../../../entities/shipment/model/slice";
import { selectDriverShipments } from "../../../entities/shipment/model/selectors";
import type { Shipment } from "../../../entities/shipment/model/types";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";

const SortableShipmentItem = ({ shipment }: { shipment: Shipment }) => {
  const dispatch = useAppDispatch();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: shipment.id });
  const [expanded, setExpanded] = useState(false);
  const [failDialogOpen, setFailDialogOpen] = useState(false);
  const [failureNote, setFailureNote] = useState("");

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleMarkDelivered = () => {
    dispatch(
      updateShipmentStatus({
        id: shipment.id,
        status: "Delivered",
      }),
    );
  };

  const handleSaveFailure = () => {
    dispatch(
      updateShipmentStatus({
        id: shipment.id,
        status: "Failed",
        note: failureNote || "Customer unavailable",
      }),
    );
    setFailDialogOpen(false);
  };

  const getStatusColor = (status: Shipment["status"]) => {
    switch (status) {
      case "Delivered":
        return "success";
      case "Failed":
        return "error";
      case "Out for Delivery":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <>
      <Card
        ref={setNodeRef}
        style={style}
        elevation={0}
        sx={{
          mb: 1.5,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
            p: 2.5,
            "&:last-child": { pb: 2.5 },
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            <Box
              {...attributes}
              {...listeners}
              role="button"
              aria-label={`Reorder delivery stop ${shipment.trackingId}`}
              tabIndex={0}
              sx={{
                cursor: "grab",
                mr: 2,
                color: "text.secondary",
                outline: "none",
                "&:focus-visible": { ring: 2, ringColor: "primary.main" },
              }}
            >
              <DragIndicatorIcon />
            </Box>
            <Box sx={{ flexGrow: 1 }}>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5 }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {shipment.trackingId}
                </Typography>
                <Chip
                  label={shipment.priority}
                  size="small"
                  variant="outlined"
                  color={
                    shipment.priority === "Express"
                      ? "error"
                      : shipment.priority === "Fragile"
                        ? "warning"
                        : "default"
                  }
                />
              </Box>
            </Box>
            <IconButton
              onClick={() => setExpanded(!expanded)}
              aria-label={`Toggle parcel manifest for ${shipment.trackingId}`}
            >
              <ExpandMoreIcon />
            </IconButton>
          </Box>

          <Box sx={{ width: "100%" }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {shipment.recipient.firstName} {shipment.recipient.lastName} —{" "}
              <Box component="span" sx={{ color: "text.secondary" }}>
                {shipment.recipient.address}, {shipment.recipient.city}
              </Box>
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 0.5, display: "block" }}
            >
              COD: ${shipment.codTotal.toFixed(2)}
              {shipment.driverNote && ` • Note: ${shipment.driverNote}`}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "space-between", sm: "flex-end" },
              gap: 1,
              width: "100%",
            }}
          >
            <Chip
              label={shipment.status}
              size="small"
              color={getStatusColor(shipment.status)}
            />
            <Button
              size="small"
              variant="contained"
              color="success"
              disabled={shipment.status === "Delivered"}
              onClick={handleMarkDelivered}
              aria-label={`Mark shipment ${shipment.trackingId} as delivered`}
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Deliver
            </Button>
            <Button
              size="small"
              variant="outlined"
              color="error"
              disabled={
                shipment.status === "Delivered" || shipment.status === "Failed"
              }
              onClick={() => setFailDialogOpen(true)}
              aria-label={`Report shipment ${shipment.trackingId} as failed`}
              sx={{ textTransform: "none", borderRadius: 2 }}
            >
              Fail
            </Button>
          </Box>
        </CardContent>

        <Collapse in={expanded}>
          <Divider />
          <CardContent sx={{ py: 2.5, bgcolor: "background.default" }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 600 }}>
              Parcel Manifest ({shipment.items.length} items)
            </Typography>
            <Stack spacing={1}>
              {shipment.items.map((item, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    bgcolor: "background.paper",
                    p: 1.5,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {item.title}{" "}
                    <Box component="span" sx={{ color: "text.secondary" }}>
                      x{item.quantity}
                    </Box>
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Collapse>
      </Card>

      <Dialog
        open={failDialogOpen}
        onClose={() => setFailDialogOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: { sx: { borderRadius: 3, p: 1 } },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Report Failed Delivery ({shipment.trackingId})
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Please provide a brief reason or note for why this delivery could
            not be completed.
          </Typography>
          <TextField
            label="Failure Reason / Note"
            value={failureNote}
            onChange={(e) => setFailureNote(e.target.value)}
            fullWidth
            multiline
            rows={3}
            placeholder="e.g. Customer unavailable, gate locked..."
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={() => setFailDialogOpen(false)}
            color="inherit"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveFailure}
            variant="contained"
            color="error"
            sx={{ textTransform: "none", borderRadius: 2 }}
          >
            Save Failure Note
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export const DriverRouteList = () => {
  const dispatch = useAppDispatch();
  const driverId = useAppSelector(
    (state: RootState) => state.auth.user?.uid || "",
  );
  const shipments = useAppSelector((state: RootState) =>
    selectDriverShipments(state, driverId),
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
