import {
  IconButton,
  MenuItem,
  Select,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
  expanded: boolean;
  onPriorityChange: (id: string, priority: ShipmentPriority) => void;
  onStatusChange: (id: string, status: ShipmentStatus) => void;
  onToggleManifest: (id: string) => void;
  onViewManifest: (shipment: Shipment) => void;
}

// One row in the master table with inline priority/status selects and actions.
export const ShipmentTableRow = ({
  shipment,
  expanded,
  onPriorityChange,
  onStatusChange,
  onToggleManifest,
  onViewManifest,
}: ShipmentTableRowProps) => {
  // Precompute display strings and the id linking to the expanded manifest row.
  const itemsSummary = getShipmentItemsSummary(shipment);
  const recipientName = `${shipment.recipient.firstName} ${shipment.recipient.lastName}`;
  const cityAndPostal = `${shipment.recipient.city}, ${shipment.recipient.postalCode}`;
  const manifestRowId = `shipment-manifest-${shipment.id}`;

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
        <Typography
          variant="body2"
          noWrap
          sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}
        >
          {shipment.trackingId}
        </Typography>
      </TableCell>
      <TableCell>
        <Tooltip
          title={`${shipment.recipient.phone} • ${shipment.recipient.company}`}
        >
          <Typography variant="body2" noWrap>
            {recipientName}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell>
        <Tooltip title={shipment.recipient.address}>
          <Typography variant="body2" noWrap>
            {shipment.recipient.address}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell>
        <Tooltip
          title={`${shipment.recipient.city}, ${shipment.recipient.state} ${shipment.recipient.postalCode}`}
        >
          <Typography variant="body2" noWrap>
            {cityAndPostal}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell>
        <Tooltip title={itemsSummary.tooltip}>
          <Typography variant="body2" noWrap>
            {itemsSummary.label}
          </Typography>
        </Tooltip>
      </TableCell>
      <TableCell
        sx={{
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
        }}
      >
        ${shipment.codTotal.toFixed(2)}
      </TableCell>
      <TableCell>
        <Select
          size="small"
          fullWidth
          value={shipment.priority}
          onChange={(e) => {
            if (isShipmentPriority(e.target.value))
              onPriorityChange(shipment.id, e.target.value);
          }}
          inputProps={{
            "aria-label": `Change priority for shipment ${shipment.trackingId}`,
          }}
          sx={{ fontSize: "0.85rem" }}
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
          fullWidth
          value={shipment.status}
          onChange={(e) => {
            if (isShipmentStatus(e.target.value))
              onStatusChange(shipment.id, e.target.value);
          }}
          inputProps={{
            "aria-label": `Change status for shipment ${shipment.trackingId}`,
          }}
          sx={{ fontSize: "0.85rem" }}
        >
          {SHIPMENT_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      {/* Sticky actions column: expand/collapse row and open manifest dialog. */}
      <TableCell
        align="right"
        sx={{
          bgcolor: "background.paper",
          position: "sticky",
          right: 0,
          zIndex: 2,
        }}
      >
        <Stack
          direction="row"
          spacing={0.5}
          sx={{ justifyContent: "flex-end", alignItems: "center" }}
        >
          <Tooltip title={expanded ? "Hide manifest" : "Show manifest"}>
            <IconButton
              size="small"
              onClick={() => onToggleManifest(shipment.id)}
              aria-label={`${expanded ? "Hide" : "Show"} manifest for shipment ${shipment.trackingId}`}
              aria-expanded={expanded}
              aria-controls={manifestRowId}
            >
              {expanded ? (
                <ExpandLessIcon fontSize="small" />
              ) : (
                <ExpandMoreIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>
          <Tooltip title="Open full manifest">
            <IconButton
              size="small"
              onClick={() => onViewManifest(shipment)}
              aria-label={`Open manifest dialog for shipment ${shipment.trackingId}`}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </TableCell>
    </TableRow>
  );
};
