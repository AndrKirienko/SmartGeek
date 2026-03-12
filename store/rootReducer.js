import { combineReducers } from "redux";
import { mentorReducer } from "@store/slices/mentorReducer";

export const rootReducer = combineReducers({
  mentor: mentorReducer,
});
