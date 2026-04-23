import { call, put } from "redux-saga/effects";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";
import { ADD_ENTITIES } from "../entitiesReducer";

export class Category extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("categories");
  }

  @action()
  public *read(_payload: void) {
    const response = yield call(this.xRead, "/api/categories");
    const normalized = this.normalizeData(response.data);
    yield put({ type: ADD_ENTITIES, payload: normalized.entities });
    return normalized.result;
  }
}

export const selectCategoriesList = (state: RootState) =>
  Object.values(state.entities.categories);
