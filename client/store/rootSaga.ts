import { all } from "redux-saga/effects";
import { clientContainer } from "@/client/di/ClientContainer";

export function* rootSaga() {
  const { Mentor, Course, Auth, Category } = clientContainer.cradle;

  yield all([
    ...Mentor.getSagas(),
    ...Course.getSagas(),
    ...Auth.getSagas(),
    ...Category.getSagas(),
  ]);
}