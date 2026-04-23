import { combineReducers } from "@reduxjs/toolkit";
import { usersReducer } from "@/client/store/entities/users";
import { authReducer } from "@/client/store/entities/auth";
import { entitiesReducer } from "./entitiesReducer";

const rootReducer = combineReducers({
  entities: entitiesReducer,
  users: usersReducer,
  auth: authReducer,
});

export default rootReducer;
