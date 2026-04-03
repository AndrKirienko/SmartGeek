import { all } from "redux-saga/effects";
import { mentor } from "@store/entities/mentors";
import { course } from "@store/entities/courses";
import { auth } from "@store/entities/auth";
import { category } from "@store/entities/categories";

export function* rootSaga() {
  yield all([
    ...mentor.getSagas(),
    ...course.getSagas(),
    ...auth.getSagas(),
    ...category.getSagas(),
  ]);
}
