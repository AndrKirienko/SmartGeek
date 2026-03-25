import { take, call, put, fork } from "redux-saga/effects";
import { xRead } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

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
    try {
      const { data } = yield call(xRead, "/api/users/mentors");
      yield put(actionReadMentorsFulfilled(data));
    } catch (error: any) {
      yield put(actionReadMentorsRejected(error.message));
    }
  }
}

export const mentorsSagas = [fork(sagaReadMentors)];

//------READ------
export const MENTORS_READ_FULFILLED = "MENTORS_READ_FULFILLED";
export const MENTORS_READ_REJECTED = "MENTORS_READ_REJECTED";
export const MENTORS_READ_PENDING = "MENTORS_READ_PENDING";

export const actionReadMentorsPending = (payload?: any) =>
  action(MENTORS_READ_PENDING, payload);
export const actionReadMentorsFulfilled = (data: any[]) =>
  action(MENTORS_READ_FULFILLED, data);
export const actionReadMentorsRejected = (error: string) =>
  action(MENTORS_READ_REJECTED, error);

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
