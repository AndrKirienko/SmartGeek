import { call } from "redux-saga/effects";
import { schema } from "normalizr";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

const initialState = {
  entries: {} as Record<string, Record<string, any>>,
  result: [] as (string | number)[],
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
        entries: action.payload.entities,
        result: action.payload.result,
        code: action.payload.code ?? null,
        message: action.payload.message ?? null,
      };

    case "READ_COURSE_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload.message ?? null,
        code: action.payload.code ?? null,
        message: action.payload.message ?? null,
      };

    default:
      return state;
  }
}

export class Course extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("courses", {
      User: new schema.Entity("users"),
      Category: new schema.Entity("categories"),
    });
  }

  @action()
  public *read(_payload: void) {
    const response = yield call(this.xRead, "/api/courses");
    return {
      ...this.normalizeData(response.data),
      code: response.code,
      message: response.message,
    };
  }
}

export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectCoursesList = (state: RootState) => {
  const { entries, result } = state.courses;
  if (!entries.courses) return [];
  return result.map((id) => entries.courses![id]);
};
// export const selectCoursesList = createSelector(
//   (state: RootState) => state.courses.entries,
//   (state: RootState) => state.courses.result,
//   (entries, result) => {
//     if (!entries.courses) return [];
//     return result.map((id) => entries.courses![id]);
//   }
// );
export const selectCategoriesCode = (state: RootState) => state.courses.code;
export const selectCategoriesMessage = (state: RootState) =>
  state.courses.message;
