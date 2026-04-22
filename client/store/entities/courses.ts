import { call } from "redux-saga/effects";
import { schema } from "normalizr";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";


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
    return this.normalizeData(response.data);
  }
}

export const selectCoursesList = (state: RootState) =>
  Object.values(state.entities.courses ?? {});