import { all, fork } from "redux-saga/effects";
import { mentorsSaga } from "@store/slices/mentors/mentorsSaga";

export function* rootSaga() {
  yield all([fork(mentorsSaga)]);
}
