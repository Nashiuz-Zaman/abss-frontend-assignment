import { useState, useMemo } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import { updateShipmentPriority, updateShipmentStatus } from "../../../entities/shipment/model/slice";
import type { Shipment } from "../../../entities/shipment/model/types";

export const AdminShipmentTable = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector((state) => state.shipments.items);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [cityFilter, setCityFilter] = useState("All");

  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

  const cities = useMemo(() => {
    const set = new Set(shipments.map((s) => s.recipient.city));
    return Array.from(set);
  }, [shipments]);

  const filteredShipments = useMemo(() => {
    return shipments.filter((s) => {
      const matchesSearch =
        s.trackingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        `${s.recipient.firstName} ${s.recipient.lastName}`.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || s.status === statusFilter;
      const matchesPriority = priorityFilter === "All" || s.priority === priorityFilter;
      const matchesCity = cityFilter === "All" || s.recipient.city === cityFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesCity;
    });
  }, [shipments, searchQuery, statusFilter, priorityFilter, cityFilter]);

  const handlePriorityChange = (id: string, priority: Shipment["priority"]) => {
    dispatch(updateShipmentPriority({ id, priority }));
  };

  const handleStatusChange = (id: string, status: Shipment["status"]) => {
    dispatch(updateShipmentStatus({ id, status }));
  };

  return (
    <Paper component="section" aria-labelledby="master-table-heading" elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
      <Typography id="master-table-heading" variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
        Master Shipment Table
      </Typography>

      {/* Filters & Search */}
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }} component="search" aria-label="Shipment filters">
        <TextField
          placeholder="Search by Tracking ID or Recipient..."
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          slotProps={{
            htmlInput: { "aria-label": "Search by Tracking ID or Recipient" },
            input: { startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} aria-hidden="true" /> }
          }}
          sx={{ flex: 1 }}
        />
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="status-filter-label">Status</InputLabel>
          <Select labelId="status-filter-label" value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="All">All Statuses</MenuItem>
            <MenuItem value="Unassigned">Unassigned</MenuItem>
            <MenuItem value="Out for Delivery">Out for Delivery</MenuItem>
            <MenuItem value="Delivered">Delivered</MenuItem>
            <MenuItem value="Failed">Failed</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="priority-filter-label">Priority</InputLabel>
          <Select labelId="priority-filter-label" value={priorityFilter} label="Priority" onChange={(e) => setPriorityFilter(e.target.value)}>
            <MenuItem value="All">All Priorities</MenuItem>
            <MenuItem value="Standard">Standard</MenuItem>
            <MenuItem value="Express">Express</MenuItem>
            <MenuItem value="Fragile">Fragile</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 140 }}>
          <InputLabel id="city-filter-label">City</InputLabel>
          <Select labelId="city-filter-label" value={cityFilter} label="City" onChange={(e) => setCityFilter(e.target.value)}>
            <MenuItem value="All">All Cities</MenuItem>
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
      <Box component="span" sx={{ position: "absolute", width: 1, height: 1, p: 0, m: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 }} aria-live="polite" aria-atomic="true">
        Showing {filteredShipments.length} of {shipments.length} shipments matching filters.
      </Box>

      {/* Table */}
      <TableContainer sx={{ maxHeight: 600, overflowX: "auto" }}>
        <Table stickyHeader size="small" aria-label="Master shipment dispatch table">
          <TableHead>
            <TableRow>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper", position: "sticky", left: 0, zIndex: 3 }}>
                Tracking ID
              </TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>Recipient</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>Full Street Address</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>City / Postal Code</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>Manifest Items</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>COD Total</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>Priority</TableCell>
              <TableCell component="th" scope="col" sx={{ fontWeight: 700, bgcolor: "background.paper" }}>Status</TableCell>
              <TableCell component="th" scope="col" align="right" sx={{ fontWeight: 700, bgcolor: "background.paper", position: "sticky", right: 0, zIndex: 3 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredShipments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                  <Typography variant="body2" color="text.secondary">
                    No shipments match your search criteria.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredShipments.map((s) => {
                const totalItemsCount = s.items.reduce((sum, item) => sum + item.quantity, 0);
                const itemsSummary = `${totalItemsCount} items (${s.items[0]?.title || "Parcel"})`;

                return (
                  <TableRow key={s.id} hover>
                    <TableCell sx={{ fontWeight: 600, bgcolor: "background.paper", position: "sticky", left: 0, zIndex: 2 }}>
                      {s.trackingId}
                    </TableCell>
                    <TableCell>
                      <Tooltip title={`${s.recipient.phone} • ${s.recipient.company}`}>
                        <span>
                          {s.recipient.firstName} {s.recipient.lastName}
                        </span>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <Tooltip title={s.recipient.address}>
                        <Typography variant="body2" noWrap sx={{ maxWidth: 200 }}>
                          {s.recipient.address}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      {s.recipient.city}, {s.recipient.postalCode}
                    </TableCell>
                    <TableCell>
                      <Tooltip title={s.items.map((i) => `${i.quantity}x ${i.title}`).join(", ")}>
                        <Typography variant="body2" noWrap sx={{ maxWidth: 180 }}>
                          {itemsSummary}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>${s.codTotal.toFixed(2)}</TableCell>
                    <TableCell>
                      <Select
                        size="small"
                        value={s.priority}
                        onChange={(e) => handlePriorityChange(s.id, e.target.value as Shipment["priority"])}
                        inputProps={{ "aria-label": `Change priority for shipment ${s.trackingId}` }}
                        sx={{ fontSize: "0.85rem", minWidth: 100 }}
                      >
                        <MenuItem value="Standard">Standard</MenuItem>
                        <MenuItem value="Express">Express</MenuItem>
                        <MenuItem value="Fragile">Fragile</MenuItem>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Select
                        size="small"
                        value={s.status}
                        onChange={(e) => handleStatusChange(s.id, e.target.value as Shipment["status"])}
                        inputProps={{ "aria-label": `Change status for shipment ${s.trackingId}` }}
                        sx={{ fontSize: "0.85rem", minWidth: 130 }}
                      >
                        <MenuItem value="Unassigned">Unassigned</MenuItem>
                        <MenuItem value="Out for Delivery">Out for Delivery</MenuItem>
                        <MenuItem value="Delivered">Delivered</MenuItem>
                        <MenuItem value="Failed">Failed</MenuItem>
                      </Select>
                    </TableCell>
                    <TableCell align="right" sx={{ bgcolor: "background.paper", position: "sticky", right: 0, zIndex: 2 }}>
                      <Button
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => setSelectedShipment(s)}
                        aria-label={`View manifest details for shipment ${s.trackingId}`}
                      >
                        View Cart
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Cart Manifest Dialog */}
      <Dialog open={Boolean(selectedShipment)} onClose={() => setSelectedShipment(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          Parcel Manifest — {selectedShipment?.trackingId}
        </DialogTitle>
        <DialogContent dividers>
          {selectedShipment && (
            <Box>
              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                Recipient Details:
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {selectedShipment.recipient.firstName} {selectedShipment.recipient.lastName} ({selectedShipment.recipient.phone})<br />
                {selectedShipment.recipient.company}<br />
                {selectedShipment.recipient.address}, {selectedShipment.recipient.city}, {selectedShipment.recipient.state} {selectedShipment.recipient.postalCode}
              </Typography>

              <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, mt: 2 }}>
                Items:
              </Typography>
              <Stack spacing={1}>
                {selectedShipment.items.map((item, idx) => (
                  <Box key={idx} sx={{ display: "flex", justifyContent: "space-between", py: 0.5, borderBottom: "1px solid", borderColor: "divider" }}>
                    <Typography variant="body2">
                      {item.quantity}x {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
              <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2, pt: 1, borderTop: "2px solid", borderColor: "divider" }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Total COD:
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
                  ${selectedShipment.codTotal.toFixed(2)}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelectedShipment(null)} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};
