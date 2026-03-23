import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@store/reducers/mentors";

const rootReducer = combineReducers({
  mentors: mentorsReducer,
});

export default rootReducer;
