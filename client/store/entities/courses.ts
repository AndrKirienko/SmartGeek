import { call } from "redux-saga/effects";
import { schema } from "normalizr";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

interface CoursesEntry {
  id: number;
  title: string;
  Category: number;
  User: number;
  [key: string]: any;
}

interface CoursesState {
  entries: {
    courses?: Record<string, CoursesEntry>;
    users?: Record<string, any>;
    categories?: Record<string, any>;
  };
  result: (string | number)[];
  loading: boolean;
  error: string | null;
  code: string | null;
  message: string | null;
}

const initialState: CoursesState = {
  entries: {},
  result: [],
  loading: false,
  error: null,
  code: null,
  message: null,
};

export function coursesReducer(
  state = initialState,
  action: { type: string; payload?: any }
): CoursesState {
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
        error: null,
        code: action.payload.code ?? null,
        message: action.payload.message ?? null,
        entries: action.payload.entities,
        result: action.payload.result,
      };

    case "READ_COURSE_ERROR":
      return {
        ...state,
        loading: false,
        code: action.payload.code ?? null,
        error: action.payload.message ?? null,
        message: action.payload.message ?? null,
      };

    default:
      return state;
  }
}

export class Course extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    const userSchema = new schema.Entity("users");
    const categorySchema = new schema.Entity("categories");

    this.initSchema("courses", {
      User: userSchema,
      Category: categorySchema,
    });
  }

  @action()
  public *read(_payload: void) {
    const response = yield call(this.xRead, "/api/courses");
    const normalized = this.normalizeData(response.data);

    return {
      ...normalized,
      code: response.code,
      message: response.message,
    };
  }
}

export const selectCoursesEntries = (state: RootState) => state.courses.entries;
export const selectCoursesResult = (state: RootState) => state.courses.result;
export const selectCoursesList = (state: RootState): CoursesEntry[] => {
  const courses = state.courses;
  if (!courses?.entries?.courses) return [];
  return courses.result.map((id) => courses.entries.courses![id]);
};
export const selectCourseById =
  (id: number) =>
  (state: RootState): CoursesEntry | undefined =>
    state.courses.entries.courses?.[id];
export const selectUsersEntries = (state: RootState) =>
  state.courses.entries.users;
export const selectCategoriesEntries = (state: RootState) =>
  state.courses.entries.categories;
export const selectCoursesLoading = (state: RootState) => state.courses.loading;
export const selectCoursesError = (state: RootState) => state.courses.error;
export const selectCoursesCode = (state: RootState) => state.courses.code;
export const selectCoursesMessage = (state: RootState) => state.courses.message;
