import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../../../entities/shipment/model/types";

// Filtering helpers and option lists for the admin shipment table.
export type StatusFilter = ShipmentStatus | "All";
export type PriorityFilter = ShipmentPriority | "All";

export interface ShipmentTableFilterState {
  searchQuery: string;
  statusFilter: StatusFilter;
  priorityFilter: PriorityFilter;
  cityFilter: string;
}

export const INITIAL_SHIPMENT_TABLE_FILTERS: ShipmentTableFilterState = {
  searchQuery: "",
  statusFilter: "All",
  priorityFilter: "All",
  cityFilter: "All",
};

export const SHIPMENT_STATUSES = [
  "Unassigned",
  "Out for Delivery",
  "Delivered",
  "Failed",
] as const satisfies readonly ShipmentStatus[];

export const SHIPMENT_PRIORITIES = [
  "Standard",
  "Express",
  "Fragile",
] as const satisfies readonly ShipmentPriority[];

// Type guards keep select values safe before sending them to Redux.
export const isShipmentStatus = (value: string): value is ShipmentStatus =>
  SHIPMENT_STATUSES.some((status) => status === value);

export const isShipmentPriority = (value: string): value is ShipmentPriority =>
  SHIPMENT_PRIORITIES.some((priority) => priority === value);

export const isStatusFilter = (value: string): value is StatusFilter =>
  value === "All" || isShipmentStatus(value);

export const isPriorityFilter = (value: string): value is PriorityFilter =>
  value === "All" || isShipmentPriority(value);

// Unique list of recipient cities for the city filter dropdown.
export const getShipmentCities = (shipments: readonly Shipment[]): string[] => {
  const cities = new Set(shipments.map((shipment) => shipment.recipient.city));
  return Array.from(cities);
};

// Apply search, status, priority, and city filters together.
export const filterShipments = (
  shipments: readonly Shipment[],
  filters: ShipmentTableFilterState,
): Shipment[] => {
  const searchQuery = filters.searchQuery.toLowerCase();

  return shipments.filter((shipment) => {
    // Search matches either the tracking id or the recipient's full name.
    const matchesSearch =
      shipment.trackingId.toLowerCase().includes(searchQuery) ||
      `${shipment.recipient.firstName} ${shipment.recipient.lastName}`
        .toLowerCase()
        .includes(searchQuery);
    const matchesStatus =
      filters.statusFilter === "All" ||
      shipment.status === filters.statusFilter;
    const matchesPriority =
      filters.priorityFilter === "All" ||
      shipment.priority === filters.priorityFilter;
    const matchesCity =
      filters.cityFilter === "All" ||
      shipment.recipient.city === filters.cityFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesCity;
  });
};

// Build a short manifest label plus a full tooltip and total unit count.
export const getShipmentItemsSummary = (
  shipment: Shipment,
): { totalCount: number; label: string; tooltip: string } => {
  const totalCount = shipment.items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  return {
    totalCount,
    label: `${totalCount} items (${shipment.items[0]?.title || "Parcel"})`,
    tooltip: shipment.items
      .map((item) => `${item.quantity}x ${item.title}`)
      .join(", "),
  };
};
