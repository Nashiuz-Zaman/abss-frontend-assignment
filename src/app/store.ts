import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../entities/auth/model/slice';
import shipmentReducer from '../entities/shipment/model/slice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    shipments: shipmentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
