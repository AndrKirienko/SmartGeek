import { all } from "redux-saga/effects";
import { mentorsSagas } from "@store/features/mentors";

export function* rootSaga() {
  yield all([...mentorsSagas]);
}
