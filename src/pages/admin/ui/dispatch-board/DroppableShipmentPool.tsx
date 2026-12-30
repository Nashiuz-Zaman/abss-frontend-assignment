import {
  Box,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Shipment } from "../../../../entities/shipment/model/types";
import type { ContainerId } from "../../model/dispatchBoard";
import { SortableDispatchItem } from "./SortableDispatchItem";

interface DroppableShipmentPoolProps {
  id: string;
  containerId: ContainerId;
  headingId: string;
  title: string;
  countColor: "warning" | "success";
  emptyText: string;
  shipments: Shipment[];
}

// Drop zone card that renders a sortable list of shipments.
export const DroppableShipmentPool = ({
  id,
  containerId,
  headingId,
  title,
  countColor,
  emptyText,
  shipments,
}: DroppableShipmentPoolProps) => {
  // Register the paper element as a drop target for this container id.
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: { containerId },
  });

  return (
    <Paper
      ref={setNodeRef}
      id={id}
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: isOver ? "primary.main" : "divider",
        bgcolor: isOver ? "action.hover" : "background.paper",
        minHeight: 350,
        maxHeight: 450,
        overflowY: "auto",
        transition: "border-color 150ms ease, background-color 150ms ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography
          id={headingId}
          variant="subtitle1"
          component="h3"
          sx={{ fontWeight: 600 }}
        >
          {title}
        </Typography>
        <Chip
          label={shipments.length}
          color={countColor}
          size="small"
          aria-live="polite"
          aria-atomic="true"
        />
      </Box>
      <Divider sx={{ mb: 2 }} />
      {/* Show a dashed empty state until something is dropped here. */}
      {shipments.length === 0 ? (
        <Box
          sx={{
            minHeight: 240,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px dashed",
            borderColor: isOver ? "primary.main" : "divider",
            borderRadius: 2,
            px: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center" }}
          >
            {emptyText}
          </Typography>
        </Box>
      ) : (
        <SortableContext
          items={shipments.map((s) => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <Stack spacing={2} role="list" aria-label={`${title} list`}>
            {shipments.map((shipment) => (
              <SortableDispatchItem
                key={shipment.id}
                shipment={shipment}
                containerId={containerId}
              />
            ))}
          </Stack>
        </SortableContext>
      )}
    </Paper>
  );
};
