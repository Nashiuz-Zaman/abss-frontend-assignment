import { arrayMove } from "@dnd-kit/sortable";
import type { Shipment } from "../../../entities/shipment/model/types";

export { DEFAULT_DRIVER_UID } from "../../../entities/shipment/model/constants";

// Pure helpers that describe the dispatch board's two pools and drop rules.
export type ContainerId = "unassigned" | "active";

export const UNASSIGNED_DROP_ID = "unassigned-container";
export const ACTIVE_DROP_ID = "active-container";

export interface DispatchPools {
  unassignedPool: Shipment[];
  activeQueue: Shipment[];
}

export type DispatchDropPlan =
  | {
      type: "assign-to-active";
      id: string;
      assignedDriverId: string;
      status: "Out for Delivery";
      driverId: string;
      newOrder: Shipment[];
      announcement: string;
    }
  | {
      type: "unassign-to-pool";
      id: string;
      assignedDriverId: null;
      status: "Unassigned";
      newOrder: Shipment[];
      announcement: string;
    }
  | {
      type: "reorder-unassigned";
      newOrder: Shipment[];
      announcement: string;
    }
  | {
      type: "reorder-active";
      driverId: string;
      newOrder: Shipment[];
      announcement: string;
    };

// Split shipments into the unassigned pool and the active driver queue.
export const getDispatchPools = (
  shipments: readonly Shipment[],
): DispatchPools => {
  const unassignedPool = shipments
    .filter((s) => s.status === "Unassigned" || !s.assignedDriverId)
    .sort((a, b) => a.routeOrder - b.routeOrder);

  const activeQueue = shipments
    .filter((s) => s.status !== "Unassigned" && Boolean(s.assignedDriverId))
    .sort((a, b) => a.routeOrder - b.routeOrder);

  return { unassignedPool, activeQueue };
};

// Which pool a shipment currently belongs to (used for the drag overlay).
export const getActiveContainer = (
  shipment: Shipment | undefined,
): ContainerId => {
  if (!shipment) return "active";

  return shipment.status === "Unassigned" || !shipment.assignedDriverId
    ? "unassigned"
    : "active";
};

// Figure out which container an id belongs to from drop data or the pools.
export const resolveContainer = ({
  id,
  dataContainerId,
  fallbackItem,
  pools,
}: {
  id: string;
  dataContainerId?: unknown;
  fallbackItem?: Shipment;
  pools: DispatchPools;
}): ContainerId | null => {
  // Draggable/droppable data is the most reliable hint.
  if (dataContainerId === "unassigned" || dataContainerId === "active") {
    return dataContainerId;
  }
  if (id === UNASSIGNED_DROP_ID) return "unassigned";
  if (id === ACTIVE_DROP_ID) return "active";
  if (pools.unassignedPool.some((s) => s.id === id)) return "unassigned";
  if (pools.activeQueue.some((s) => s.id === id)) return "active";
  if (fallbackItem) {
    return fallbackItem.status === "Unassigned" ||
      !fallbackItem.assignedDriverId
      ? "unassigned"
      : "active";
  }
  return null;
};

// Decide what a drop means (assign, unassign, or reorder) without mutating state.
export const planDispatchDrop = ({
  activeId,
  overId,
  activeContainerId,
  overContainerId,
  shipments,
  pools,
  driverId,
}: {
  activeId: string;
  overId: string;
  activeContainerId?: unknown;
  overContainerId?: unknown;
  shipments: readonly Shipment[];
  pools: DispatchPools;
  driverId: string;
}): DispatchDropPlan | null => {
  const activeItem = shipments.find((s) => s.id === activeId);
  if (!activeItem) return null;

  const sourceContainer = resolveContainer({
    id: activeId,
    dataContainerId: activeContainerId,
    fallbackItem: activeItem,
    pools,
  });
  const targetContainer = resolveContainer({
    id: overId,
    dataContainerId: overContainerId,
    pools,
  });

  if (!sourceContainer || !targetContainer) return null;

  // Drag from pool to active queue: assign the shipment and insert it by drop target.
  if (sourceContainer === "unassigned" && targetContainer === "active") {
    const updatedActiveItem: Shipment = {
      ...activeItem,
      assignedDriverId: driverId,
      status: "Out for Delivery",
    };

    const filteredActive = pools.activeQueue.filter((s) => s.id !== activeId);
    const overIndex = filteredActive.findIndex((s) => s.id === overId);
    const nextActive =
      overIndex !== -1
        ? [
            ...filteredActive.slice(0, overIndex),
            updatedActiveItem,
            ...filteredActive.slice(overIndex),
          ]
        : [...filteredActive, updatedActiveItem];

    return {
      type: "assign-to-active",
      id: activeId,
      assignedDriverId: driverId,
      status: "Out for Delivery",
      driverId,
      newOrder: nextActive,
      announcement: `Assigned shipment ${activeItem.trackingId} to active driver queue.`,
    };
  }

  // Drag from active queue back to the pool: unassign and insert by drop target.
  if (sourceContainer === "active" && targetContainer === "unassigned") {
    const updatedUnassignedItem: Shipment = {
      ...activeItem,
      assignedDriverId: null,
      status: "Unassigned",
    };

    const filteredUnassigned = pools.unassignedPool.filter(
      (s) => s.id !== activeId,
    );
    const overIndex = filteredUnassigned.findIndex((s) => s.id === overId);
    const nextUnassigned =
      overIndex !== -1
        ? [
            ...filteredUnassigned.slice(0, overIndex),
            updatedUnassignedItem,
            ...filteredUnassigned.slice(overIndex),
          ]
        : [...filteredUnassigned, updatedUnassignedItem];

    return {
      type: "unassign-to-pool",
      id: activeId,
      assignedDriverId: null,
      status: "Unassigned",
      newOrder: nextUnassigned,
      announcement: `Unassigned shipment ${activeItem.trackingId} back to unassigned pool.`,
    };
  }

  // Drag within the unassigned pool: just reorder it.
  if (sourceContainer === "unassigned" && targetContainer === "unassigned") {
    const oldIndex = pools.unassignedPool.findIndex((s) => s.id === activeId);
    const newIndex = pools.unassignedPool.findIndex((s) => s.id === overId);
    if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
      const nextOrder = arrayMove(pools.unassignedPool, oldIndex, newIndex);
      return {
        type: "reorder-unassigned",
        newOrder: nextOrder,
        announcement: `Reordered unassigned shipment ${activeItem.trackingId}.`,
      };
    }
    return null;
  }

  // Drag within the active queue: reorder the driver's stops.
  if (sourceContainer === "active" && targetContainer === "active") {
    const oldIndex = pools.activeQueue.findIndex((s) => s.id === activeId);
    const newIndex = pools.activeQueue.findIndex((s) => s.id === overId);
    if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
      const nextOrder = arrayMove(pools.activeQueue, oldIndex, newIndex);
      return {
        type: "reorder-active",
        driverId,
        newOrder: nextOrder,
        announcement: `Reordered active shipment ${activeItem.trackingId}.`,
      };
    }
  }

  return null;
};
