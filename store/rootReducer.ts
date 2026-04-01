import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/entities/mentors";
import { coursesReducer } from "@store/entities/courses";
import { authReducer } from "@store/entities/auth";
import { categoriesReducer } from "@store/entities/categories";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
  courses: coursesReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
