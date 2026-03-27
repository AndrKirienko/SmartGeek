import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/features/mentors";
import { coursesReducer } from "@store/features/courses";
import { authReducer } from "@store/features/auth";
import { categoriesReducer } from "@store/features/categories";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
  courses: coursesReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
