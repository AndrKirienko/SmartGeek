import { take, call, put, fork } from "redux-saga/effects";
import { MentorsAPI } from "@utils/api/mentors.api";
import { actionReadMentorsOk, MENTORS_READ_REQUESTED } from "@store/actions";

export function* sagaReadMentors() {
  while (true) {
    const { payload } = yield take(MENTORS_READ_REQUESTED);
    const { data } = yield call([MentorsAPI, MentorsAPI.readAll]);
    yield put(actionReadMentorsOk(data));
  }
}

export const mentorsSagas = [fork(sagaReadMentors)];
