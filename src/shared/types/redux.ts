import type { UnknownAction, ThunkDispatch } from "@reduxjs/toolkit";
import type { AuthState } from "../../entities/auth/model/types";
import type { ShipmentState } from "../../entities/shipment/model/types";

// Root state shape and thunk-aware dispatch type for the store.
export interface RootState {
  auth: AuthState;
  shipments: ShipmentState;
}

export type AppDispatch = ThunkDispatch<RootState, unknown, UnknownAction>;
