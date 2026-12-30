import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../../../entities/shipment/model/types";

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

export const isShipmentStatus = (value: string): value is ShipmentStatus =>
  SHIPMENT_STATUSES.some((status) => status === value);

export const isShipmentPriority = (value: string): value is ShipmentPriority =>
  SHIPMENT_PRIORITIES.some((priority) => priority === value);

export const isStatusFilter = (value: string): value is StatusFilter =>
  value === "All" || isShipmentStatus(value);

export const isPriorityFilter = (value: string): value is PriorityFilter =>
  value === "All" || isShipmentPriority(value);

export const getShipmentCities = (shipments: readonly Shipment[]): string[] => {
  const cities = new Set(shipments.map((shipment) => shipment.recipient.city));
  return Array.from(cities);
};

export const filterShipments = (
  shipments: readonly Shipment[],
  filters: ShipmentTableFilterState,
): Shipment[] => {
  const searchQuery = filters.searchQuery.toLowerCase();

  return shipments.filter((shipment) => {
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
