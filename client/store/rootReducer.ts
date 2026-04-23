import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@/client/store/entities/mentors";
import { authReducer } from "@/client/store/entities/auth";
import { categoriesReducer } from "@/client/store/entities/categories";
import { entitiesReducer } from "./entitiesReducer";

const rootReducer = combineReducers({
  entities: entitiesReducer,
  mentors: mentorsReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
