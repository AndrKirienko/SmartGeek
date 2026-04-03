import { all } from "redux-saga/effects";
import { Mentors } from "@store/entities/mentors";
import { Courses } from "@store/entities/courses";
import { auth } from "@store/entities/auth";
import { Categories } from "@store/entities/categories";

export function* rootSaga() {
  yield all([
    ...Mentors.getSagas(),
    ...Courses.getSagas(),
    ...auth.getSagas(),
    ...Categories.getSagas(),
  ]);
}
