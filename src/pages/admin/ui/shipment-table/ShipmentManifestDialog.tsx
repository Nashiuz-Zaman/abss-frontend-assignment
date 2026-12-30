import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";
import type { Shipment } from "../../../../entities/shipment/model/types";

interface ShipmentManifestDialogProps {
  shipment: Shipment | null;
  onClose: () => void;
}

// Modal showing the full recipient details and item list for one shipment.
export const ShipmentManifestDialog = ({
  shipment,
  onClose,
}: ShipmentManifestDialogProps) => {
  return (
    <Dialog
      open={Boolean(shipment)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Parcel Manifest — {shipment?.trackingId}
      </DialogTitle>
      <DialogContent dividers>
        {/* Only render the body when a shipment is selected. */}
        {shipment && (
          <Box>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 600 }}
            >
              Recipient Details:
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              {shipment.recipient.firstName} {shipment.recipient.lastName} (
              {shipment.recipient.phone})<br />
              {shipment.recipient.company}<br />
              {shipment.recipient.address}, {shipment.recipient.city},{" "}
              {shipment.recipient.state} {shipment.recipient.postalCode}
            </Typography>

            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{ fontWeight: 600, mt: 2 }}
            >
              Items:
            </Typography>
            <Stack spacing={1}>
              {shipment.items.map((item, idx) => (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    py: 0.5,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="body2">
                    {item.quantity}x {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
            </Stack>
            {/* Cash-on-delivery total for the whole shipment. */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
                pt: 1,
                borderTop: "2px solid",
                borderColor: "divider",
              }}
            >
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Total COD:
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700, color: "primary.main" }}
              >
                ${shipment.codTotal.toFixed(2)}
              </Typography>
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};
