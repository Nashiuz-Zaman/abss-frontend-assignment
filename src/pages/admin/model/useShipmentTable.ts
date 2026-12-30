import { useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import {
  updateShipmentPriority,
  updateShipmentStatus,
} from "../../../entities/shipment/model/slice";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "../../../entities/shipment/model/types";
import { selectShipments } from "../../../entities/shipment/model/selectors";
import {
  filterShipments,
  getShipmentCities,
  INITIAL_SHIPMENT_TABLE_FILTERS,
  type PriorityFilter,
  type ShipmentTableFilterState,
  type StatusFilter,
} from "./shipmentTable";

export interface UseShipmentTableResult {
  shipments: Shipment[];
  filteredShipments: Shipment[];
  cities: string[];
  filters: ShipmentTableFilterState;
  selectedShipment: Shipment | null;
  expandedShipmentIds: ReadonlySet<string>;
  setSearchQuery: (value: string) => void;
  setStatusFilter: (value: StatusFilter) => void;
  setPriorityFilter: (value: PriorityFilter) => void;
  setCityFilter: (value: string) => void;
  changePriority: (id: string, priority: ShipmentPriority) => void;
  changeStatus: (id: string, status: ShipmentStatus) => void;
  toggleManifestRow: (id: string) => void;
  openManifest: (shipment: Shipment) => void;
  closeManifest: () => void;
}

// State and actions for the admin shipment table (filters, selection, expansion).
export const useShipmentTable = (): UseShipmentTableResult => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector(selectShipments);

  const [filters, setFilters] = useState<ShipmentTableFilterState>(
    INITIAL_SHIPMENT_TABLE_FILTERS,
  );
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(
    null,
  );
  const [expandedShipmentIds, setExpandedShipmentIds] = useState<Set<string>>(
    () => new Set(),
  );

  // Derive city options and filtered rows from the current shipments.
  const cities = useMemo(() => getShipmentCities(shipments), [shipments]);

  const filteredShipments = useMemo(
    () => filterShipments(shipments, filters),
    [shipments, filters],
  );

  // Each filter setter updates just its own field.
  const setSearchQuery = (searchQuery: string) => {
    setFilters((current) => ({ ...current, searchQuery }));
  };

  const setStatusFilter = (statusFilter: StatusFilter) => {
    setFilters((current) => ({ ...current, statusFilter }));
  };

  const setPriorityFilter = (priorityFilter: PriorityFilter) => {
    setFilters((current) => ({ ...current, priorityFilter }));
  };

  const setCityFilter = (cityFilter: string) => {
    setFilters((current) => ({ ...current, cityFilter }));
  };

  const changePriority = (id: string, priority: ShipmentPriority) => {
    dispatch(updateShipmentPriority({ id, priority }));
  };

  const changeStatus = (id: string, status: ShipmentStatus) => {
    dispatch(updateShipmentStatus({ id, status }));
  };

  // Expand or collapse the inline manifest row for a shipment.
  const toggleManifestRow = (id: string) => {
    setExpandedShipmentIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const openManifest = (shipment: Shipment) => {
    setSelectedShipment(shipment);
  };

  const closeManifest = () => {
    setSelectedShipment(null);
  };

  return {
    shipments,
    filteredShipments,
    cities,
    filters,
    selectedShipment,
    expandedShipmentIds,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setCityFilter,
    changePriority,
    changeStatus,
    toggleManifestRow,
    openManifest,
    closeManifest,
  };
};
