import { call } from "redux-saga/effects";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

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
    case "READ_COURSE_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
        code: null,
        message: null,
      };
    case "READ_COURSE_RESULT":
      return {
        ...state,
        loading: false,
        list: action.payload.data,
        error: null,
        code: action.payload.code,
        message: action.payload.message,
      };
    case "READ_COURSE_ERROR":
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

class Course extends BaseEntity {
  @action()
  *read(_payload: void) {
    yield call(this.xRead, "/api/courses");
  }
}

export const course = new Course() as any;

export const selectCoursesList = (state: RootState) => state.courses.list;
export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectCoursesCode = (state: RootState) => state.courses.code;
export const selectCoursesMessage = (state: RootState) => state.courses.message;
