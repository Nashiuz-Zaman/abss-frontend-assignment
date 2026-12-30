import { Paper } from "@mui/material";
import {
  DispatchCardContent,
  type DispatchShipmentCardProps,
} from "./DispatchCardContent";

// Static shipment card used as the drag overlay preview.
export const DispatchCard = ({
  shipment,
  containerId,
}: DispatchShipmentCardProps) => (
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
    <DispatchCardContent shipment={shipment} containerId={containerId} />
  </Paper>
);
