import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { countReducer } from "./slices/counterReducer";

const composeEnhancers =
  (typeof window !== "undefined" &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  ((f) => f);

export const store = createStore(
  countReducer,
  composeEnhancers(applyMiddleware(thunk))
);

export type RootState = ReturnType<typeof store.getState>;
