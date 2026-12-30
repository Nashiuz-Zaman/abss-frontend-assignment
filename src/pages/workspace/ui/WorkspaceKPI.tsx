import { Card, CardContent, Typography, Stack, Box } from "@mui/material";
import { useAppSelector } from "../../../shared/lib/redux/hooks";
import type { RootState } from "../../../shared/types/redux";
import { selectWorkspaceKPIs } from "../../../entities/shipment/model/selectors";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PaymentsIcon from "@mui/icons-material/Payments";

// Three KPI cards summarizing the driver's current route.
export const WorkspaceKPI = () => {
  const driverId = useAppSelector(
    (state: RootState) => state.auth.user?.uid || "",
  );
  const { assigned, completed, codTotal } = useAppSelector((state: RootState) =>
    selectWorkspaceKPIs(state, driverId),
  );

  return (
    <Stack
      component="section"
      aria-label="Route Performance KPIs"
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ mb: 3 }}
    >
      <KPI
        title="Assigned Stops"
        value={assigned}
        icon={<LocalShippingIcon color="primary" sx={{ fontSize: 28 }} />}
      />
      <KPI
        title="Completed Deliveries"
        value={`${completed}/${assigned}`}
        icon={<CheckCircleIcon color="success" sx={{ fontSize: 28 }} />}
      />
      <KPI
        title="Remaining COD"
        value={`$${codTotal.toFixed(2)}`}
        icon={<PaymentsIcon color="warning" sx={{ fontSize: 28 }} />}
      />
    </Stack>
  );
};

// Small presentational card used for each metric.
const KPI = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) => (
  <Card
    elevation={0}
    sx={{
      flex: 1,
      borderRadius: 3,
      border: "1px solid",
      borderColor: "divider",
      transition: "transform 0.2s, box-shadow 0.2s",
      "&:hover": {
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        transform: "translateY(-2px)",
      },
    }}
  >
    <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 3, "&:last-child": { pb: 3 } }}>
      <Box>
        <Typography color="text.secondary" variant="overline" sx={{ fontWeight: 600, letterSpacing: "0.5px" }}>
          {title}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 0.5 }}>
          {value}
        </Typography>
      </Box>
      <Box
        sx={{
          p: 1.5,
          borderRadius: 2.5,
          bgcolor: "background.default",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
    </CardContent>
  </Card>
);
