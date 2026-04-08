import { all } from "redux-saga/effects";
import { mentor } from "@/client/store/entities/mentors";
import { course } from "@/client/store/entities/courses";
import { auth } from "@/client/store/entities/auth";
import { category } from "@/client/store/entities/categories";

export function* rootSaga() {
  yield all([
    ...mentor.getSagas(),
    ...course.getSagas(),
    ...auth.getSagas(),
    ...category.getSagas(),
  ]);
}
