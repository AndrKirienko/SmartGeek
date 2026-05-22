import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState } from "@/client/store/index";

//!REMOVE
export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
