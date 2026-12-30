import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Shipment, ShipmentState } from "./types";
import { DEFAULT_DRIVER_UID } from "./constants";
import type { DummyUser, DummyCart, DummyProduct } from "../../../shared/api/dummyJson";

// Build a human-readable tracking id for seeded shipments.
const generateTrackingId = (index: number) => `TRK-${1000 + index + 1}`;

// A shipment sits in the unassigned pool when it has no driver or is unassigned.
const isInUnassignedPool = (shipment: Shipment): boolean =>
  shipment.status === "Unassigned" || !shipment.assignedDriverId;

// Re-number the unassigned pool from 0 so its order stays contiguous.
const normalizeUnassignedRouteOrder = (items: Shipment[]): void => {
  items
    .filter(isInUnassignedPool)
    .sort((a, b) => a.routeOrder - b.routeOrder)
    .forEach((shipment, index) => {
      shipment.routeOrder = index;
    });
};

// Seed shipments from DummyJSON users and carts (one cart per shipment).
export const fetchShipments = createAsyncThunk(
  "shipments/fetchShipments",
  async () => {
    // Fetch users and carts together so each cart can borrow a recipient.
    const [usersRes, cartsRes] = await Promise.all([
      fetch("https://dummyjson.com/users?limit=25").then((res) => res.json()),
      fetch("https://dummyjson.com/carts?limit=20").then((res) => res.json()),
    ]);

    const users: DummyUser[] = usersRes.users;
    const carts: DummyCart[] = cartsRes.carts;

    // Pair each cart with a user, wrapping around if there are more carts.
    return carts.map((cart: DummyCart, index: number) => {
      const user = users[index % users.length];
      return {
        id: String(cart.id),
        trackingId: generateTrackingId(index),
        recipient: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          company: user.company.name,
          address: user.address.address,
          city: user.address.city,
          state: user.address.state,
          postalCode: user.address.postalCode,
        },
        items: cart.products.map((p: DummyProduct) => ({
          id: p.id,
          title: p.title,
          quantity: p.quantity,
          price: p.price,
        })),
        codTotal: cart.discountedTotal,
        assignedDriverId: null,
        routeOrder: 0,
        status: "Unassigned",
        priority: "Standard",
        driverNote: "",
      } as Shipment;
    });
  },
);

// Rehydrate saved shipments so local edits survive a page refresh.
const initialState: ShipmentState = {
  items: JSON.parse(localStorage.getItem("shipments") || "[]"),
  loading: false,
  error: null,
};

const shipmentSlice = createSlice({
  name: "shipments",
  initialState,
  reducers: {
    // Apply a new route order for one driver's stops.
    reorderShipments: (
      state,
      action: PayloadAction<{ driverId: string; newOrder: Shipment[] }>,
    ) => {
      const { driverId, newOrder } = action.payload;

      newOrder.forEach((shipment, index) => {
        const item = state.items.find((s) => s.id === shipment.id);
        // Only touch shipments that belong to this driver (or the demo driver).
        if (
          item &&
          (item.assignedDriverId === driverId ||
            item.assignedDriverId === DEFAULT_DRIVER_UID ||
            item.assignedDriverId === "driver@dispatch.demo")
        ) {
          item.routeOrder = index;
        }
      });

      localStorage.setItem("shipments", JSON.stringify(state.items));
    },
    // Reorder the unassigned pool and keep it at the front of the list.
    reorderUnassignedShipments: (
      state,
      action: PayloadAction<{ newOrder: Shipment[] }>,
    ) => {
      const { newOrder } = action.payload;
      const unassignedIds = newOrder.map((s) => s.id);
      // Keep assigned shipments in their existing order after the pool.
      const assignedItems = state.items.filter((s) => s.assignedDriverId && s.status !== "Unassigned");
      const reorderedUnassigned = unassignedIds
        .map((id) => state.items.find((s) => s.id === id))
        .filter((s): s is Shipment => s !== undefined);

      reorderedUnassigned.forEach((s, index) => {
        s.routeOrder = index;
      });

      state.items = [...reorderedUnassigned, ...assignedItems];
      localStorage.setItem("shipments", JSON.stringify(state.items));
    },
    // Change a shipment's status and handle pool moves when it changes buckets.
    updateShipmentStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: Shipment["status"];
        note?: string;
      }>,
    ) => {
      const shipment = state.items.find((s) => s.id === action.payload.id);
      if (!shipment) return;

      const nextStatus = action.payload.status;
      const wasInUnassignedPool = isInUnassignedPool(shipment);

      if (action.payload.note) shipment.driverNote = action.payload.note;

      // Moving back to unassigned clears the driver and appends to the pool.
      if (nextStatus === "Unassigned") {
        if (!wasInUnassignedPool) {
          // Append to the unassigned pool rather than keeping a driver route index.
          shipment.routeOrder = Number.MAX_SAFE_INTEGER;
        }
        shipment.status = "Unassigned";
        shipment.assignedDriverId = null;
        normalizeUnassignedRouteOrder(state.items);
      } else {
        shipment.status = nextStatus;
        // Leaving the pool assigns it to the demo driver at the end of the route.
        if (wasInUnassignedPool) {
          const activeMaxRouteOrder = state.items
            .filter((s) => s.id !== shipment.id && !isInUnassignedPool(s))
            .reduce((max, s) => Math.max(max, s.routeOrder), -1);
          shipment.assignedDriverId = DEFAULT_DRIVER_UID;
          shipment.routeOrder = activeMaxRouteOrder + 1;
          normalizeUnassignedRouteOrder(state.items);
        }
      }

      localStorage.setItem("shipments", JSON.stringify(state.items));
    },
    // Assign or unassign a shipment and place it in the right route position.
    assignShipment: (
      state,
      action: PayloadAction<{
        id: string;
        assignedDriverId: string | null;
        status?: Shipment["status"];
      }>,
    ) => {
      const shipment = state.items.find((s) => s.id === action.payload.id);
      if (shipment) {
        shipment.assignedDriverId = action.payload.assignedDriverId;
        // Default status follows whether a driver is now attached.
        shipment.status =
          action.payload.status ||
          (action.payload.assignedDriverId ? "Out for Delivery" : "Unassigned");
        if (!action.payload.assignedDriverId) {
          shipment.routeOrder = 0;
        } else {
          // Append after the driver's other stops.
          const driverItems = state.items.filter(
            (s) =>
              s.assignedDriverId === action.payload.assignedDriverId &&
              s.id !== shipment.id,
          );
          shipment.routeOrder = driverItems.length;
        }
        localStorage.setItem("shipments", JSON.stringify(state.items));
      }
    },
    // Update only the priority flag on a shipment.
    updateShipmentPriority: (
      state,
      action: PayloadAction<{
        id: string;
        priority: Shipment["priority"];
      }>,
    ) => {
      const shipment = state.items.find((s) => s.id === action.payload.id);
      if (shipment) {
        shipment.priority = action.payload.priority;
        localStorage.setItem("shipments", JSON.stringify(state.items));
      }
    },
  },
  // Persist freshly fetched shipments and track loading/error flags.
  extraReducers: (builder) => {
    builder
      .addCase(fetchShipments.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        fetchShipments.fulfilled,
        (state, action: PayloadAction<Shipment[]>) => {
          state.loading = false;
          state.items = action.payload;
          localStorage.setItem("shipments", JSON.stringify(action.payload));
        },
      )
      .addCase(fetchShipments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch shipments";
      });
  },
});

export default shipmentSlice.reducer;
export const {
  reorderShipments,
  reorderUnassignedShipments,
  updateShipmentStatus,
  assignShipment,
  updateShipmentPriority,
} = shipmentSlice.actions;
