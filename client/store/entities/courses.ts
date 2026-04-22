import { call } from "redux-saga/effects";
import { schema } from "normalizr";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

const initialState = {
  entries: {},
};

export function coursesReducer(
  state = initialState,
  action: { type: string; payload?: any }
) {
  switch (action.type) {
    case "READ_COURSE_RESULT":
      return {
        ...state,
        entries: action.payload.entities,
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
    return { ...this.normalizeData(response.data) };
  }
}

export const selectCoursesList = (state: RootState) => {
  const { entries } = state.courses;
  if (!entries.courses) return [];
  return Object.values(entries.courses);
};
// export const selectCoursesList = createSelector(
//   (state: RootState) => state.courses.entries,
//   (state: RootState) => state.courses.result,
//   (entries, result) => {
//     if (!entries.courses) return [];
//     return result.map((id) => entries.courses![id]);
//   }
// );
