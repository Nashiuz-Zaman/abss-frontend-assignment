import { Box, Paper, Typography, Chip, Button, Stack, Divider, Grid } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import { assignShipment } from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";

export const AdminDispatchBoard = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector((state) => state.shipments.items);

  const unassignedPool = shipments.filter((s) => s.status === "Unassigned" || !s.assignedDriverId);
  const activeQueue = shipments.filter((s) => s.status !== "Unassigned" && s.assignedDriverId);

  const handleAssign = (id: string) => {
    dispatch(assignShipment({ id, assignedDriverId: "driver-default-uid", status: "Out for Delivery" }));
  };

  const handleUnassign = (id: string) => {
    dispatch(assignShipment({ id, assignedDriverId: null, status: "Unassigned" }));
  };

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Dispatcher Control Center • Assign shipments and monitor last-mile operations.
      </Typography>
      <Grid container spacing={3}>
        {/* Unassigned Pool */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              minHeight: 350,
              maxHeight: 450,
              overflowY: "auto",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Unassigned Shipments Pool
              </Typography>
              <Chip label={unassignedPool.length} color="warning" size="small" />
            </Box>
            <Divider sx={{ mb: 2 }} />
            {unassignedPool.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
                All shipments have been assigned.
              </Typography>
            ) : (
              <Stack spacing={2}>
                {unassignedPool.map((shipment: Shipment) => (
                  <Paper
                    key={shipment.id}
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
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                      <DragIndicatorIcon color="action" fontSize="small" />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                          {shipment.trackingId} • {shipment.recipient.firstName} {shipment.recipient.lastName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {shipment.recipient.address}, {shipment.recipient.city}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
                      <Chip
                        label={shipment.priority}
                        size="small"
                        color={
                          shipment.priority === "Fragile"
                            ? "error"
                            : shipment.priority === "Express"
                            ? "warning"
                            : "default"
                        }
                      />
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<AssignmentTurnedInIcon />}
                        onClick={() => handleAssign(shipment.id)}
                      >
                        Assign
                      </Button>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>

        {/* Active Driver Queue */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              minHeight: 350,
              maxHeight: 450,
              overflowY: "auto",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Active Driver Queue (driver@dispatch.demo)
              </Typography>
              <Chip label={activeQueue.length} color="success" size="small" />
            </Box>
            <Divider sx={{ mb: 2 }} />
            {activeQueue.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
                No active shipments assigned to queue.
              </Typography>
            ) : (
              <Stack spacing={2}>
                {activeQueue.map((shipment: Shipment) => (
                  <Paper
                    key={shipment.id}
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
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                      <DragIndicatorIcon color="action" fontSize="small" />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle2" noWrap sx={{ fontWeight: 600 }}>
                          {shipment.trackingId} • {shipment.recipient.firstName} {shipment.recipient.lastName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {shipment.recipient.address}, {shipment.recipient.city}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
                      <Chip label={shipment.status} size="small" color={shipment.status === "Delivered" ? "success" : "info"} />
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<AssignmentReturnIcon />}
                        onClick={() => handleUnassign(shipment.id)}
                      >
                        Unassign
                      </Button>
                    </Box>
                  </Paper>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
