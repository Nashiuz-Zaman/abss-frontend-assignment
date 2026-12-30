import { Fragment } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../../../../entities/shipment/model/types";
import { ShipmentManifestRow } from "./ShipmentManifestRow";
import { ShipmentTableRow } from "./ShipmentTableRow";

// Column widths must stay in sync with the header/row cells below.
const COLUMN_WIDTHS = [
  "8%", // Tracking ID
  "11%", // Recipient
  "11%", // Full Street Address
  "12%", // City / Postal Code
  "12%", // Manifest Items
  "7%", // COD Total
  "10%", // Priority
  "10%", // Status
  "5%", // Actions
] as const;

const TABLE_MIN_WIDTH = 1500;

interface ShipmentDataTableProps {
  shipments: readonly Shipment[];
  expandedShipmentIds: ReadonlySet<string>;
  onPriorityChange: (id: string, priority: ShipmentPriority) => void;
  onStatusChange: (id: string, status: ShipmentStatus) => void;
  onToggleManifest: (id: string) => void;
  onViewManifest: (shipment: Shipment) => void;
}

// Scrollable shipment table with a sticky header and expandable manifest rows.
export const ShipmentDataTable = ({
  shipments,
  expandedShipmentIds,
  onPriorityChange,
  onStatusChange,
  onToggleManifest,
  onViewManifest,
}: ShipmentDataTableProps) => {
  return (
    <TableContainer sx={{ maxHeight: 600, overflowX: "auto" }}>
      <Table
        stickyHeader
        size="small"
        aria-label="Master shipment dispatch table"
        sx={{ tableLayout: "fixed", minWidth: TABLE_MIN_WIDTH, width: "100%" }}
      >
        {/* Fixed layout with explicit column widths for horizontal scrolling. */}
        <colgroup>
          {COLUMN_WIDTHS.map((width, index) => (
            <col key={index} style={{ width }} />
          ))}
        </colgroup>
        <TableHead>
          <TableRow>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                position: "sticky",
                left: 0,
                zIndex: 3,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Tracking ID
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Recipient
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Full Street Address
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              City / Postal Code
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Manifest Items
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              COD Total
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Priority
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Status
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              align="right"
              sx={{
                fontWeight: 700,
                bgcolor: "background.paper",
                position: "sticky",
                right: 0,
                zIndex: 3,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        {/* Each shipment renders its normal row plus a collapsible manifest row. */}
        <TableBody>
          {shipments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                <Typography variant="body2" color="text.secondary">
                  No shipments match your search criteria.
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            shipments.map((shipment) => {
              const expanded = expandedShipmentIds.has(shipment.id);

              return (
                <Fragment key={shipment.id}>
                  <ShipmentTableRow
                    shipment={shipment}
                    expanded={expanded}
                    onPriorityChange={onPriorityChange}
                    onStatusChange={onStatusChange}
                    onToggleManifest={onToggleManifest}
                    onViewManifest={onViewManifest}
                  />
                  <ShipmentManifestRow
                    shipment={shipment}
                    expanded={expanded}
                  />
                </Fragment>
              );
            })
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
