import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../../shared/types/redux";
import { DEFAULT_DRIVER_UID } from "./constants";

export const selectShipments = (state: RootState) => state.shipments.items;

export const selectDriverShipments = createSelector(
  [selectShipments, (_: RootState, driverId: string) => driverId, (state: RootState) => state.auth.user?.email || ""],
  (shipments, driverId, driverEmail) =>
    shipments
      .filter(
        (s) =>
          s.assignedDriverId === driverId ||
          s.assignedDriverId === DEFAULT_DRIVER_UID ||
          s.assignedDriverId === "driver@dispatch.demo" ||
          (driverEmail && s.assignedDriverId === driverEmail),
      )
      .sort((a, b) => a.routeOrder - b.routeOrder),
);

export const selectWorkspaceKPIs = createSelector(
  [selectDriverShipments],
  (shipments) => {
    const assigned = shipments.length;
    const completed = shipments.filter((s) => s.status === "Delivered").length;
    const codTotal = shipments
      .filter((s) => s.status !== "Delivered" && s.status !== "Failed")
      .reduce((sum, s) => sum + s.codTotal, 0);

    return { assigned, completed, codTotal };
  },
);
