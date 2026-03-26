import { call, fork, put, take } from "redux-saga/effects";
import { xRead } from "@utils/xFetch";
import { RootState } from "@store/index";
import { action } from "@store/actions";

const initialState = {
  list: [] as any[],
  loading: false,
  error: null as string | null,
};

export function coursesReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    // READ
    case COURSES_READ_PENDING:
      return { ...state, loading: true, error: null };
    case COURSES_READ_FULFILLED:
      return { ...state, loading: false, list: action.payload };
    case COURSES_READ_REJECTED:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}

function* sagaReadCourses() {
  while (true) {
    yield take(COURSES_READ_PENDING);
    try {
      const { data } = yield call(xRead, "/api/courses");
      yield put(actionReadCoursesFulfilled(data));
    } catch (error: any) {
      yield put(actionReadCoursesRejected(error.message));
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
export const actionReadCoursesFulfilled = (data?: any[]) =>
  action(COURSES_READ_FULFILLED, data);
export const actionReadCoursesRejected = (error: string) =>
  action(COURSES_READ_REJECTED, error);

export const selectCoursesList = (state: RootState) => state.courses.list;
export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
