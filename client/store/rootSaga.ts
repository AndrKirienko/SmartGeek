import { all } from "redux-saga/effects";
import BaseEntity from "../di/BaseEntity";
import { clientContainer } from "../di/ClientContainer";

export function* rootSaga() {
  yield all(BaseEntity.getSagas(clientContainer));
}