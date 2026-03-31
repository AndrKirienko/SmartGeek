import { all } from "redux-saga/effects";
import { Mentors } from "@store/features/mentors";
import { coursesSagas } from "@store/features/courses";
import { authSagas } from "@store/features/auth";
import { categoriesSagas } from "@store/features/categories";

export function* rootSaga() {
  yield all([
    ...Mentors.getSagas(),
    ...coursesSagas,
    ...authSagas,
    ...categoriesSagas,
  ]);
}
