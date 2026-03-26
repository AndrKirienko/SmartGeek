import { take, call, put, fork } from "redux-saga/effects";
import { xDelete, xRead, xSave } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
  code: null as string | null,
  message: null as string | null,
};

export function mentorsReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    //SAVE
    case MENTOR_SAVE_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case MENTOR_SAVE_FULFILLED:
      return {
        ...state,
        loading: false,
        list: state.list.map((mentor) =>
          mentor.id === action.payload.data.id ? action.payload.data : mentor
        ),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case MENTOR_SAVE_REJECTED:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    // READ
    case MENTORS_READ_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case MENTORS_READ_FULFILLED:
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case MENTORS_READ_REJECTED:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    //DELETE
    case MENTOR_DELETE_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case MENTOR_DELETE_FULFILLED:
      return {
        ...state,
        loading: false,
        list: state.list.filter((mentor) => mentor.id !== action.payload.id),
        code: action.payload.code,
        error: null,
        message: action.payload.message,
      };
    case MENTOR_DELETE_REJECTED:
      return {
        ...state,
        loading: false,
        error: action.payload.message,
        code: action.payload.code,
        message: action.payload.message,
      };

    default:
      return state;
  }
}

function* sagaSaveMentors() {
  while (true) {
    const { payload } = yield take(MENTOR_SAVE_PENDING);
    try {
      const result = yield call(xSave, `/api/users/${payload.id}`, payload);
      yield put(actionSaveMentorFulfilled(result));
    } catch (error: any) {
      yield put(actionSaveMentorRejected(error));
    }
  }
}

function* sagaReadMentors() {
  while (true) {
    yield take(MENTORS_READ_PENDING);
    try {
      const result = yield call(xRead, "/api/users/mentors");
      yield put(actionReadMentorsFulfilled(result));
    } catch (error: any) {
      yield put(actionReadMentorsRejected(error));
    }
  }
}

function* sagaDeleteMentor() {
  while (true) {
    const { payload: id } = yield take(MENTOR_DELETE_PENDING);
    try {
      const result = yield call(xDelete, `/api/users/${id}`);
      yield put(actionDeleteMentorFulfilled({ ...result, id }));
    } catch (error: any) {
      yield put(actionDeleteMentorRejected(error));
    }
  }
}

export const mentorsSagas = [
  fork(sagaSaveMentors),
  fork(sagaReadMentors),
  fork(sagaDeleteMentor),
];

//------SAVE------
export const MENTOR_SAVE_PENDING = "MENTOR_SAVE_PENDING";
export const MENTOR_SAVE_FULFILLED = "MENTOR_SAVE_FULFILLED";
export const MENTOR_SAVE_REJECTED = "MENTOR_SAVE_REJECTED";

export const actionSaveMentorPending = (payload: any) =>
  action(MENTOR_SAVE_PENDING, payload);
export const actionSaveMentorFulfilled = (payload: any) =>
  action(MENTOR_SAVE_FULFILLED, payload);
export const actionSaveMentorRejected = (error: string) =>
  action(MENTOR_SAVE_REJECTED, error);

//------READ------
export const MENTORS_READ_FULFILLED = "MENTORS_READ_FULFILLED";
export const MENTORS_READ_REJECTED = "MENTORS_READ_REJECTED";
export const MENTORS_READ_PENDING = "MENTORS_READ_PENDING";

export const actionReadMentorsPending = (payload?: any) =>
  action(MENTORS_READ_PENDING, payload);
export const actionReadMentorsFulfilled = (payload?: any) =>
  action(MENTORS_READ_FULFILLED, payload);
export const actionReadMentorsRejected = (error: string) =>
  action(MENTORS_READ_REJECTED, error);

//------DELETE------
export const MENTOR_DELETE_PENDING = "MENTOR_DELETE_PENDING";
export const MENTOR_DELETE_FULFILLED = "MENTOR_DELETE_FULFILLED";
export const MENTOR_DELETE_REJECTED = "MENTOR_DELETE_REJECTED";

export const actionDeleteMentorPending = (payload: string | number) =>
  action(MENTOR_DELETE_PENDING, payload);
export const actionDeleteMentorFulfilled = (payload: string | number) =>
  action(MENTOR_DELETE_FULFILLED, payload);
export const actionDeleteMentorRejected = (error: string) =>
  action(MENTOR_DELETE_REJECTED, error);

export const selectMentorsList = (state: RootState) => state.mentors.list;
export const selectMentorsLoading = (state: RootState) => state.mentors.loading;
export const selectMentorsError = (state: RootState) => state.mentors.error;
export const selectMentorsCode = (state: RootState) => state.mentors.code;
export const selectMentorsMessage = (state: RootState) => state.mentors.message;
