import { take, call, put, fork } from "redux-saga/effects";
import { xRead } from "@utils/xFetch";
import { RootState } from "@store/index";
import {
  MENTORS_READ_PENDING,
  MENTORS_READ_FULFILLED,
  MENTORS_READ_REJECTED,
  actionReadMentorsFulfilled,
} from "@store/actions";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
};

export function mentorsReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    case MENTORS_READ_PENDING:
      return { ...state, loading: true, error: null };

    case MENTORS_READ_FULFILLED:
      return { ...state, loading: false, list: action.payload };

    case MENTORS_READ_REJECTED:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

function* sagaReadMentors() {
  while (true) {
    yield take(MENTORS_READ_PENDING);
    const { data } = yield call(xRead, "/api/users/mentors");
    yield put(actionReadMentorsFulfilled(data));
  }
}

export const mentorsSagas = [fork(sagaReadMentors)];

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
