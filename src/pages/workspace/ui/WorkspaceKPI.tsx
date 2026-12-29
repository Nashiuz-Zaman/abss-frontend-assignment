import { Card, CardContent, Typography, Stack } from "@mui/material";
import { useAppSelector } from "../../../app/hooks";
import { selectWorkspaceKPIs } from "../../../entities/shipment/model/selectors";
import { RootState } from "../../../app/store";

export const WorkspaceKPI = () => {
  const driverId = useAppSelector((state: RootState) => state.auth.user?.uid || "");
  const { assigned, completed, codTotal } = useAppSelector((state) => selectWorkspaceKPIs(state, driverId));

  return (
    <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
      <KPI title="Assigned Stops" value={assigned} />
      <KPI title="Completed Deliveries" value={`${completed}/${assigned}`} />
      <KPI title="Remaining COD" value={`$${codTotal.toFixed(2)}`} />
    </Stack>
  );
};

const KPI = ({ title, value }: { title: string; value: string | number }) => (
  <Card sx={{ flex: 1 }}>
    <CardContent>
      <Typography color="textSecondary" variant="overline">{title}</Typography>
      <Typography variant="h4">{value}</Typography>
    </CardContent>
  </Card>
);
