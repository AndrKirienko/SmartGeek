import { take, call, put, fork } from "redux-saga/effects";
import { xDelete, xRead, xSave } from "@utils/xFetch";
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
    //SAVE
    case MENTORS_SAVE_PENDING:
      return { ...state, loading: true, error: null };
    case MENTORS_SAVE_FULFILLED:
      return {
        ...state,
        loading: false,
        list: state.list.map((mentor) =>
          mentor.id === action.payload.id ? action.payload : mentor
        ),
      };
    case MENTORS_SAVE_REJECTED:
      return { ...state, loading: false, error: action.payload };

    // READ
    case MENTORS_READ_PENDING:
      return { ...state, loading: true, error: null };
    case MENTORS_READ_FULFILLED:
      return { ...state, loading: false, list: action.payload };
    case MENTORS_READ_REJECTED:
      return { ...state, loading: false, error: action.payload };

    //DELETE
    case MENTORS_DELETE_PENDING:
      return { ...state, loading: true, error: null };
    case MENTORS_DELETE_FULFILLED:
      return {
        ...state,
        loading: false,
        list: state.list.filter((mentor) => mentor.id !== action.payload),
      };
    case MENTORS_DELETE_REJECTED:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

function* sagaSaveMentors() {
  while (true) {
    const { payload } = yield take(MENTORS_SAVE_PENDING);
    try {
      const { data } = yield call(xSave, `/api/users/${payload.id}`, payload);
      yield put(actionSaveMentorsFulfilled(data));
    } catch (error: any) {
      yield put(actionSaveMentorsRejected(error.message));
    }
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

function* sagaDeleteMentor() {
  while (true) {
    const { payload } = yield take(MENTORS_DELETE_PENDING);
    try {
      yield call(xDelete, `/api/users/${payload}`);
      yield put(actionDeleteMentorsFulfilled(payload));
    } catch (error: any) {
      yield put(actionDeleteMentorsRejected(error.message));
    }
  }
}

export const mentorsSagas = [
  fork(sagaSaveMentors),
  fork(sagaReadMentors),
  fork(sagaDeleteMentor),
];

//------SAVE------
export const MENTORS_SAVE_PENDING = "MENTORS_SAVE_PENDING";
export const MENTORS_SAVE_FULFILLED = "MENTORS_SAVE_FULFILLED";
export const MENTORS_SAVE_REJECTED = "MENTORS_SAVE_REJECTED";

export const actionSaveMentorsPending = (payload: any) =>
  action(MENTORS_SAVE_PENDING, payload);
export const actionSaveMentorsFulfilled = (payload: any) =>
  action(MENTORS_SAVE_FULFILLED, payload);
export const actionSaveMentorsRejected = (error: string) =>
  action(MENTORS_SAVE_REJECTED, error);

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

//------DELETE------
export const MENTORS_DELETE_PENDING = "MENTORS_DELETE_PENDING";
export const MENTORS_DELETE_FULFILLED = "MENTORS_DELETE_FULFILLED";
export const MENTORS_DELETE_REJECTED = "MENTORS_DELETE_REJECTED";

export const actionDeleteMentorsPending = (payload: string | number) =>
  action(MENTORS_DELETE_PENDING, payload);
export const actionDeleteMentorsFulfilled = (payload: string | number) =>
  action(MENTORS_DELETE_FULFILLED, payload);
export const actionDeleteMentorsRejected = (error: string) =>
  action(MENTORS_DELETE_REJECTED, error);

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
