import { combineReducers } from "@reduxjs/toolkit";
import { authReducer } from "@/client/store/entities/auth";
import { entitiesReducer } from "./entitiesReducer";

const rootReducer = combineReducers({
  entities: entitiesReducer,
  auth: authReducer,
});

export default rootReducer;
