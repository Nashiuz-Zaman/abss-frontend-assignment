import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../entities/auth/model/slice";
import shipmentReducer from "../entities/shipment/model/slice";

// Single Redux store holding auth and shipments state.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    shipments: shipmentReducer,
  },
});

export type { RootState, AppDispatch } from "../shared/types/redux";
