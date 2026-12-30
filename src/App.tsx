import { useEffect } from "react";
import { AppRouter } from './app/router/AppRouter';
import { fetchShipments } from "./entities/shipment/model/slice";
import { setAuthState } from "./entities/auth/model/slice";
import { useAppDispatch, useAppSelector } from "./shared/lib/redux/hooks";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./shared/config/firebase";
import { Box, CircularProgress } from "@mui/material";

// Root component: keeps Firebase auth and shipment data in sync with Redux.
function App() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.shipments);
  const authLoading = useAppSelector((state) => state.auth.loading);

  // Listen for Firebase auth changes and map the user into Redux.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const email = firebaseUser.email ?? "";
        // Simple role rule: emails containing "admin" get admin access.
        const role = email.toLowerCase().includes("admin") ? "admin" : "driver";
        dispatch(
          setAuthState({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            role,
          }),
        );
      } else {
        dispatch(setAuthState(null));
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  // Only load shipments when the store is empty; mutations are kept locally.
  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchShipments());
    }
  }, [dispatch, items.length]);

  // Wait for Firebase to report the initial auth state before rendering routes.
  if (authLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return <AppRouter />;
}

export default App;
