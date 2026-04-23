import { call, put } from "redux-saga/effects";
import { schema } from "normalizr";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";
import { ADD_ENTITIES } from "../entitiesReducer";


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
    const normalized = this.normalizeData(response.data);
    yield put({ type: ADD_ENTITIES, payload: normalized.entities });
    return normalized.result;
  }
}

export const selectCoursesList = (state: RootState) =>
  Object.values(state.entities.courses ?? {});