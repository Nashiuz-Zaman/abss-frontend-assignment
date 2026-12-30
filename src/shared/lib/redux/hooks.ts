import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../types/redux";

// Typed Redux hooks so components get proper state/dispatch types.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
