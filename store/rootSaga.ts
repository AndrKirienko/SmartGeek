import { all } from "redux-saga/effects";
import { Mentors } from "@store/entities/mentors";
import { Courses } from "@store/entities/courses";
import { authSagas } from "@store/entities/auth";
import { categoriesSagas } from "@store/entities/categories";

export function* rootSaga() {
  yield all([
    ...Mentors.getSagas(),
    ...Courses.getSagas(),
    ...authSagas,
    ...categoriesSagas,
  ]);
}
