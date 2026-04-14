import { all } from "redux-saga/effects";
import BaseEntity from "../di/BaseEntity";

export function* rootSaga() {
  yield all(BaseEntity.getSagas());
}
