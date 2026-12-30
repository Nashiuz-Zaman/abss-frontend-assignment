import { useEffect } from "react";
import { AppRouter } from './app/router/AppRouter';
import { fetchShipments } from "./entities/shipment/model/slice";
import { useAppDispatch, useAppSelector } from "./shared/lib/redux/hooks";

function App() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.shipments);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchShipments());
    }
  }, [dispatch, items.length]);

  return <AppRouter />;
}

export default App;
