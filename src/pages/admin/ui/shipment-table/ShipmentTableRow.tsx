import {
  Button,
  MenuItem,
  Select,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../../../../entities/shipment/model/types";
import {
  getShipmentItemsSummary,
  isShipmentPriority,
  isShipmentStatus,
  SHIPMENT_PRIORITIES,
  SHIPMENT_STATUSES,
} from "../../model/shipmentTable";

interface ShipmentTableRowProps {
  shipment: Shipment;
  onPriorityChange: (id: string, priority: ShipmentPriority) => void;
  onStatusChange: (id: string, status: ShipmentStatus) => void;
  onViewManifest: (shipment: Shipment) => void;
}

export const ShipmentTableRow = ({
  shipment,
  onPriorityChange,
  onStatusChange,
  onViewManifest,
}: ShipmentTableRowProps) => {
  const itemsSummary = getShipmentItemsSummary(shipment);

  return (
    <TableRow hover>
      <TableCell
        sx={{
          fontWeight: 600,
          bgcolor: "background.paper",
          position: "sticky",
          left: 0,
          zIndex: 2,
        }}
      >
        {shipment.trackingId}
      </TableCell>
      <TableCell>
        <Tooltip
          title={`${shipment.recipient.phone} • ${shipment.recipient.company}`}
        >
          <span>
            {shipment.recipient.firstName} {shipment.recipient.lastName}
          </span>
        </Tooltip>
      </TableCell>
      <TableCell>
        <Tooltip title={shipment.recipient.address}>
          <Typography variant="body2" noWrap sx={{ maxWidth: 200 }}>
            {shipment.recipient.address}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell>
        {shipment.recipient.city}, {shipment.recipient.postalCode}
      </TableCell>
      <TableCell>
        <Tooltip title={itemsSummary.tooltip}>
          <Typography variant="body2" noWrap sx={{ maxWidth: 180 }}>
            {itemsSummary.label}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell sx={{ fontWeight: 600 }}>
        ${shipment.codTotal.toFixed(2)}
      </TableCell>
      <TableCell>
        <Select
          size="small"
          value={shipment.priority}
          onChange={(e) => {
            if (isShipmentPriority(e.target.value))
              onPriorityChange(shipment.id, e.target.value);
          }}
          inputProps={{
            "aria-label": `Change priority for shipment ${shipment.trackingId}`,
          }}
          sx={{ fontSize: "0.85rem", minWidth: 100 }}
        >
          {SHIPMENT_PRIORITIES.map((priority) => (
            <MenuItem key={priority} value={priority}>
              {priority}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell>
        <Select
          size="small"
          value={shipment.status}
          onChange={(e) => {
            if (isShipmentStatus(e.target.value))
              onStatusChange(shipment.id, e.target.value);
          }}
          inputProps={{
            "aria-label": `Change status for shipment ${shipment.trackingId}`,
          }}
          sx={{ fontSize: "0.85rem", minWidth: 130 }}
        >
          {SHIPMENT_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell
        align="right"
        sx={{
          bgcolor: "background.paper",
          position: "sticky",
          right: 0,
          zIndex: 2,
        }}
      >
        <Button
          size="small"
          startIcon={<VisibilityIcon />}
          onClick={() => onViewManifest(shipment)}
          aria-label={`View manifest details for shipment ${shipment.trackingId}`}
        >
          View Cart
        </Button>
      </TableCell>
    </TableRow>
  );
};
