import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/features/mentors";
import { coursesReducer } from "@store/features/courses";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
  courses: coursesReducer,
});

export default rootReducer;
