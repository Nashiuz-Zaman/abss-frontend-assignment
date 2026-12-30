import {
  closestCenter,
  rectIntersection,
  type CollisionDetection,
} from "@dnd-kit/core";

// Prefer real rect intersections, then fall back to nearest card center.
export const dispatchCollisionDetection: CollisionDetection = (args) => {
  const rectIntersections = rectIntersection(args);
  if (rectIntersections.length > 0) {
    return rectIntersections;
  }
  return closestCenter(args);
};
