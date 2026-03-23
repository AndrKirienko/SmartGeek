import { all } from "redux-saga/effects";
import { mentorsSagas } from "@store/slices/mentors/mentorsSaga";

export function* rootSaga() {
  yield all([...mentorsSagas]);
}
