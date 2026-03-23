import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/slices/mentors/mentorsReducer";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
});

export default rootReducer;
