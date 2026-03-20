import { actionChannel, take, fork, call, put } from "redux-saga/effects";
import {
  mentorsActions,
  MENTORS_READ_REQUESTED,
} from "@store/slices/mentors/mentorsSlice";
import { MentorsAPI } from "@utils/api/mentors.api";

function* handleReadMentors(_payload?: unknown) {
  const { data } = yield call(MentorsAPI.readAll);
  yield put(mentorsActions.MENTORS_READ_SUCCESS(data));
}

export function* mentorsSaga() {
  const requestChannel = yield actionChannel(MENTORS_READ_REQUESTED);

  while (true) {
    const { payload } = yield take(requestChannel);
    yield fork(handleReadMentors, payload);
  }
}
