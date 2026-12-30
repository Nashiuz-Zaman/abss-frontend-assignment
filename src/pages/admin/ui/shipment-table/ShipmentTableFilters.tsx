import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import {
  isPriorityFilter,
  isStatusFilter,
  SHIPMENT_PRIORITIES,
  SHIPMENT_STATUSES,
  type PriorityFilter,
  type ShipmentTableFilterState,
  type StatusFilter,
} from "../../model/shipmentTable";

interface ShipmentTableFiltersProps {
  filters: ShipmentTableFilterState;
  cities: readonly string[];
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StatusFilter) => void;
  onPriorityChange: (value: PriorityFilter) => void;
  onCityChange: (value: string) => void;
}

// Search box and status/priority/city dropdowns for the shipment table.
export const ShipmentTableFilters = ({
  filters,
  cities,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onCityChange,
}: ShipmentTableFiltersProps) => {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ mb: 3 }}
      component="search"
      aria-label="Shipment filters"
    >
      <TextField
        placeholder="Search by Tracking ID or Recipient..."
        size="small"
        value={filters.searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        slotProps={{
          htmlInput: { "aria-label": "Search by Tracking ID or Recipient" },
          input: {
            startAdornment: (
              <SearchIcon color="action" sx={{ mr: 1 }} aria-hidden="true" />
            ),
          },
        }}
        sx={{ flex: 1 }}
      />
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="status-filter-label">Status</InputLabel>
        <Select
          labelId="status-filter-label"
          value={filters.statusFilter}
          label="Status"
          onChange={(e) => {
            // Narrow the string value before sending it to the filter state.
            if (isStatusFilter(e.target.value)) onStatusChange(e.target.value);
          }}
        >
          <MenuItem value="All">All Statuses</MenuItem>
          {SHIPMENT_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="priority-filter-label">Priority</InputLabel>
        <Select
          labelId="priority-filter-label"
          value={filters.priorityFilter}
          label="Priority"
          onChange={(e) => {
            if (isPriorityFilter(e.target.value))
              onPriorityChange(e.target.value);
          }}
        >
          <MenuItem value="All">All Priorities</MenuItem>
          {SHIPMENT_PRIORITIES.map((priority) => (
            <MenuItem key={priority} value={priority}>
              {priority}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl size="small" sx={{ minWidth: 140 }}>
        <InputLabel id="city-filter-label">City</InputLabel>
        <Select
          labelId="city-filter-label"
          value={filters.cityFilter}
          label="City"
          onChange={(e) => onCityChange(e.target.value)}
        >
          <MenuItem value="All">All Cities</MenuItem>
          {cities.map((city) => (
            <MenuItem key={city} value={city}>
              {city}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};
