import type { ReactNode } from "react";
import { Box, Chip, Typography } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import type { Shipment } from "../../../../entities/shipment/model/types";
import type { ContainerId } from "../../model/dispatchBoard";

// Shared card content showing shipment info and a contextual status chip.
export interface DispatchShipmentCardProps {
  shipment: Shipment;
  containerId: ContainerId;
}

interface DispatchCardContentProps extends DispatchShipmentCardProps {
  dragHandle?: ReactNode;
}

export const DispatchCardContent = ({
  shipment,
  containerId,
  dragHandle,
}: DispatchCardContentProps) => (
  <>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
      {/* Use the provided drag handle, or a plain icon for the overlay. */}
      {dragHandle ?? (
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
      )}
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
      {/* In the pool we care about priority; in the queue we care about status. */}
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
  </>
);
