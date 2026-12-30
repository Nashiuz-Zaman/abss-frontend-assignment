import { useState } from "react";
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
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { useAppDispatch } from "../../../shared/lib/redux/hooks";
import { updateShipmentStatus } from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";

// Single draggable stop card with expandable manifest and delivery actions.
export const SortableShipmentItem = ({ shipment }: { shipment: Shipment }) => {
  const dispatch = useAppDispatch();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: shipment.id });
  const [expanded, setExpanded] = useState(false);
  const [failDialogOpen, setFailDialogOpen] = useState(false);
  const [failureNote, setFailureNote] = useState("");

  // Apply dnd-kit's transform so the card follows the drag.
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Mark the stop delivered with one click.
  const handleMarkDelivered = () => {
    dispatch(
      updateShipmentStatus({
        id: shipment.id,
        status: "Delivered",
      }),
    );
  };

  // Save the failure note (with a fallback) and mark the shipment failed.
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

  // Map shipment status to MUI chip colors.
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
            {/* Drag handle: only this area starts a reorder drag. */}
            <Box
              {...attributes}
              {...listeners}
              role="button"
              aria-label={`Reorder delivery stop ${shipment.trackingId}`}
              tabIndex={0}
              sx={{
                cursor: "grab",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                minWidth: 40,
                minHeight: 40,
                ml: -1,
                mr: 2,
                borderRadius: 1,
                touchAction: "none",
                color: "text.secondary",
                outline: "none",
                "&:focus-visible": { ring: 2, ringColor: "primary.main" },
                "&:active": { cursor: "grabbing" },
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

        {/* Expandable parcel manifest with line items and totals. */}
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

      {/* Dialog for recording why a delivery failed. */}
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
