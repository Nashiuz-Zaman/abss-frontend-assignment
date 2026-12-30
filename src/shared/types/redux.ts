import type { UnknownAction, ThunkDispatch } from "@reduxjs/toolkit";
import type { AuthState } from "../../entities/auth/model/types";
import type { ShipmentState } from "../../entities/shipment/model/types";

export interface RootState {
  auth: AuthState;
  shipments: ShipmentState;
}

export type AppDispatch = ThunkDispatch<RootState, unknown, UnknownAction>;
