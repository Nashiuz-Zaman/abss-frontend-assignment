import { useMemo, useState } from "react";
import {
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useAppDispatch, useAppSelector } from "../../../shared/lib/redux/hooks";
import {
  assignShipment,
  reorderShipments,
  reorderUnassignedShipments,
} from "../../../entities/shipment/model/slice";
import { dispatchCollisionDetection } from "../lib/dispatchCollisionDetection";
import {
  DEFAULT_DRIVER_UID,
  getActiveContainer,
  getDispatchPools,
  planDispatchDrop,
} from "./dispatchBoard";

export const useDispatchBoard = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector((state) => state.shipments.items);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const { unassignedPool, activeQueue } = useMemo(
    () => getDispatchPools(shipments),
    [shipments],
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const id = String(event.active.id);
    setActiveId(id);
    const item = shipments.find((s) => s.id === id);
    if (item) {
      setAnnouncement(
        `Grabbed shipment ${item.trackingId}. Use arrow keys to reorder or move between container pools, Space or Enter to drop, Escape to cancel.`,
      );
    }
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setAnnouncement("Drag cancelled.");
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) {
      setAnnouncement("Drag cancelled.");
      return;
    }

    const plan = planDispatchDrop({
      activeId: String(active.id),
      overId: String(over.id),
      activeContainerId: active.data.current?.containerId,
      overContainerId: over.data.current?.containerId,
      shipments,
      pools: { unassignedPool, activeQueue },
      driverId: DEFAULT_DRIVER_UID,
    });
    if (!plan) return;

    switch (plan.type) {
      case "assign-to-active":
        dispatch(
          assignShipment({
            id: plan.id,
            assignedDriverId: plan.assignedDriverId,
            status: plan.status,
          }),
        );
        dispatch(
          reorderShipments({
            driverId: plan.driverId,
            newOrder: plan.newOrder,
          }),
        );
        break;
      case "unassign-to-pool":
        dispatch(
          assignShipment({
            id: plan.id,
            assignedDriverId: null,
            status: plan.status,
          }),
        );
        dispatch(
          reorderUnassignedShipments({ newOrder: plan.newOrder }),
        );
        break;
      case "reorder-unassigned":
        dispatch(
          reorderUnassignedShipments({ newOrder: plan.newOrder }),
        );
        break;
      case "reorder-active":
        dispatch(
          reorderShipments({
            driverId: plan.driverId,
            newOrder: plan.newOrder,
          }),
        );
        break;
    }
    setAnnouncement(plan.announcement);
  };

  const activeShipment = activeId
    ? shipments.find((s) => s.id === activeId)
    : undefined;
  const activeContainer = getActiveContainer(activeShipment);

  return {
    unassignedPool,
    activeQueue,
    activeShipment,
    activeContainer,
    announcement,
    sensors,
    collisionDetection: dispatchCollisionDetection,
    handleDragStart,
    handleDragCancel,
    handleDragEnd,
  };
};
