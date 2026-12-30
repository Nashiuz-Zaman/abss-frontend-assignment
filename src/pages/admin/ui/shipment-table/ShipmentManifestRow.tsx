import {
  Box,
  Collapse,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from "@mui/material";
import { DEFAULT_DRIVER_UID } from "../../../../entities/shipment/model/constants";
import type { Shipment } from "../../../../entities/shipment/model/types";

interface ShipmentManifestRowProps {
  shipment: Shipment;
  expanded: boolean;
}

// Inline expanded row that shows recipient, driver, and item details.
export const ShipmentManifestRow = ({
  shipment,
  expanded,
}: ShipmentManifestRowProps) => {
  // Total pieces across all line items.
  const totalUnits = shipment.items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  // Show a readable email for the demo driver placeholder id.
  const driverLabel =
    shipment.assignedDriverId === DEFAULT_DRIVER_UID
      ? "driver@dispatch.demo"
      : shipment.assignedDriverId;

  return (
    <TableRow
      id={`shipment-manifest-${shipment.id}`}
      aria-label={`Expanded manifest for ${shipment.trackingId}`}
      sx={{
        "&:hover": { backgroundColor: "transparent" },
      }}
    >
      <TableCell
        colSpan={9}
        sx={{
          p: 0,
          borderBottom: expanded ? 1 : 0,
          borderColor: "divider",
          bgcolor: "action.hover",
        }}
      >
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box
            sx={{
              position: "sticky",
              left: 0,
              maxWidth: "calc(100vw - 120px)",
              px: { xs: 2, md: 3 },
              py: 2.5,
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "minmax(220px, 300px) minmax(0, 1fr)",
                },
                gap: { xs: 2, md: 3 },
                alignItems: "start",
              }}
            >
              {/* Left column: who receives the parcel and who drives it. */}
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ fontWeight: 700, lineHeight: 1.5 }}
                >
                  Recipient
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {shipment.recipient.firstName} {shipment.recipient.lastName}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 0.25 }}
                >
                  {shipment.recipient.company} • {shipment.recipient.phone}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ display: "block", mt: 0.5, overflowWrap: "anywhere" }}
                >
                  {shipment.recipient.address}, {shipment.recipient.city},{" "}
                  {shipment.recipient.state} {shipment.recipient.postalCode}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 1.5,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  COD: ${shipment.codTotal.toFixed(2)}
                </Typography>
                {driverLabel && (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    noWrap
                    sx={{ display: "block", mt: 0.25 }}
                  >
                    Assigned driver: {driverLabel}
                  </Typography>
                )}
              </Box>

              {/* Right column: line items with quantity and line total. */}
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ fontWeight: 700, lineHeight: 1.5 }}
                >
                  Manifest Items ({totalUnits} units)
                </Typography>
                <Stack spacing={0.25}>
                  {shipment.items.map((item, index) => (
                    <Box
                      key={`${item.id}-${index}`}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "minmax(0, 1fr) auto auto",
                        columnGap: 2,
                        alignItems: "baseline",
                        py: 0.75,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        "&:last-of-type": { borderBottom: 0 },
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ minWidth: 0, overflowWrap: "anywhere" }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        noWrap
                      >
                        x{item.quantity}
                      </Typography>
                      <Typography
                        variant="body2"
                        noWrap
                        sx={{
                          fontWeight: 600,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>
        </Collapse>
      </TableCell>
    </TableRow>
  );
};
