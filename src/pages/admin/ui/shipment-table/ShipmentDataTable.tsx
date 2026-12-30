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
import { ShipmentTableRow } from "./ShipmentTableRow";

interface ShipmentDataTableProps {
  shipments: readonly Shipment[];
  onPriorityChange: (id: string, priority: ShipmentPriority) => void;
  onStatusChange: (id: string, status: ShipmentStatus) => void;
  onViewManifest: (shipment: Shipment) => void;
}

export const ShipmentDataTable = ({
  shipments,
  onPriorityChange,
  onStatusChange,
  onViewManifest,
}: ShipmentDataTableProps) => {
  return (
    <TableContainer sx={{ maxHeight: 600, overflowX: "auto" }}>
      <Table stickyHeader size="small" aria-label="Master shipment dispatch table">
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
              }}
            >
              Tracking ID
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              Recipient
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              Full Street Address
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              City / Postal Code
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              Manifest Items
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              COD Total
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
            >
              Priority
            </TableCell>
            <TableCell
              component="th"
              scope="col"
              sx={{ fontWeight: 700, bgcolor: "background.paper" }}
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
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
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
            shipments.map((shipment) => (
              <ShipmentTableRow
                key={shipment.id}
                shipment={shipment}
                onPriorityChange={onPriorityChange}
                onStatusChange={onStatusChange}
                onViewManifest={onViewManifest}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
