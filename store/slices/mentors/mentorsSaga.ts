import { call, put, takeLatest } from "redux-saga/effects";
import { mentorsActions } from "@store/slices/mentors/mentorsSlice";
import { MentorsAPI } from "@utils/api/mentors.api";

function* handleReadMentors() {
  const { data } = yield call(MentorsAPI.readAll);
  yield put(mentorsActions.readMentorsSuccess(data));
}

export function* mentorsSaga() {
  yield takeLatest(mentorsActions.readMentorsRequest.type, handleReadMentors);
}
