import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/features/mentors";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
});

export default rootReducer;
