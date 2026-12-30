import { Box, Paper } from "@mui/material";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  DispatchCardContent,
  type DispatchShipmentCardProps,
} from "./DispatchCardContent";

// Draggable wrapper around the dispatch card content.
export const SortableDispatchItem = ({
  shipment,
  containerId,
}: DispatchShipmentCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: shipment.id,
    data: { containerId, shipment },
  });

  // Follow the drag transform and dim the original while dragging.
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <Box ref={setNodeRef} style={style} role="listitem">
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          bgcolor: "background.paper",
          cursor: "default",
        }}
      >
        <DispatchCardContent
          shipment={shipment}
          containerId={containerId}
          // Only the grip icon triggers dragging, so buttons stay clickable.
          dragHandle={
            <Box
              {...attributes}
              {...listeners}
              role="button"
              aria-label={`Drag shipment ${shipment.trackingId}`}
              tabIndex={0}
              sx={{
                cursor: "grab",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                minWidth: 40,
                minHeight: 40,
                borderRadius: 1,
                touchAction: "none",
                color: "text.secondary",
                outline: "none",
                "&:active": { cursor: "grabbing" },
              }}
            >
              <DragIndicatorIcon fontSize="small" />
            </Box>
          }
        />
      </Paper>
    </Box>
  );
};
