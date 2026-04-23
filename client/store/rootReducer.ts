import { combineReducers } from "@reduxjs/toolkit";
import { usersReducer } from "@/client/store/entities/users";
import { authReducer } from "@/client/store/entities/auth";
import { categoriesReducer } from "@/client/store/entities/categories";
import { entitiesReducer } from "./entitiesReducer";

const rootReducer = combineReducers({
  entities: entitiesReducer,
  users: usersReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
