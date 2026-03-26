import { call, fork, put, take } from "redux-saga/effects";
import { xRead } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
  code: null as string | null,
  message: null as string | null,
};

export function coursesReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    // READ
    case COURSES_READ_PENDING:
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case COURSES_READ_FULFILLED:
      console.log(action);
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        error: null,
        code: action.payload.code,
        message: action.payload.message,
      };
    case COURSES_READ_REJECTED:
      return {
        ...state,
        loading: false,
        code: action.payload.code,
        error: action.payload.message,
        messages: action.payload.message,
      };

    default:
      return state;
  }
}

function* sagaReadCourses() {
  while (true) {
    yield take(COURSES_READ_PENDING);
    try {
      const result = yield call(xRead, "/api/courses");
      yield put(actionReadCoursesFulfilled(result));
    } catch (error: any) {
      yield put(actionReadCoursesRejected(error));
    }
  }
}

export const coursesSagas = [fork(sagaReadCourses)];

//------READ------
export const COURSES_READ_PENDING = "COURSES_READ_PENDING";
export const COURSES_READ_FULFILLED = "COURSES_READ_FULFILLED";
export const COURSES_READ_REJECTED = "COURSES_READ_REJECTED";

export const actionReadCoursesPending = (payload?: any) =>
  action(COURSES_READ_PENDING, payload);
export const actionReadCoursesFulfilled = (payload?: any) =>
  action(COURSES_READ_FULFILLED, payload);
export const actionReadCoursesRejected = (error: string) =>
  action(COURSES_READ_REJECTED, error);

export const selectCoursesList = (state: RootState) => state.courses.list;
export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectCoursesCode = (state: RootState) => state.courses.code;
export const selectCoursesMessage = (state: RootState) => state.courses.message;
