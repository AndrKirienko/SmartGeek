import { all } from "redux-saga/effects";
import { mentorsSagas } from "@store/reducers/mentors";

export function* rootSaga() {
  yield all([...mentorsSagas]);
}
