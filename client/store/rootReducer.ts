import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@/client/store/entities/mentors";
import { coursesReducer } from "@/client/store/entities/courses";
import { authReducer } from "@/client/store/entities/auth";
import { categoriesReducer } from "@/client/store/entities/categories";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
  courses: coursesReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
