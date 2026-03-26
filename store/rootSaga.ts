import { all } from "redux-saga/effects";
import { mentorsSagas } from "@store/features/mentors";
import { coursesSagas } from "@store/features/courses";
import { authSagas } from "@store/features/auth";

export function* rootSaga() {
  yield all([...mentorsSagas, ...coursesSagas, ...authSagas]);
}
