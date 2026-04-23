import { call, put } from "redux-saga/effects";
import BaseEntity from "@/client/di/BaseEntity";
import { RootState } from "@/client/store/index";
import { action } from "@/client/decorators/action";
import { ADD_ENTITIES, DELETE_ENTITIES } from "../entitiesReducer";

export class User extends BaseEntity {
  constructor(opts: any) {
    super(opts);
    this.initSchema("users");
  }

  @action()
  public *read(_payload: void) {
    const response = yield call(this.xRead, "/api/users/mentors");
    const normalized = this.normalizeData(response.data);

    yield put({ type: ADD_ENTITIES, payload: normalized.entities });

    return normalized.result;
  }

  @action()
  public *save(payload: any) {
    const response = yield call(
      this.xSave,
      `/api/users/${payload.id}`,
      payload
    );
    const normalized = this.normalizeData(response.data);

    yield put({ type: ADD_ENTITIES, payload: normalized.entities });
    return normalized.result;
  }

  @action()
  public *delete(id: number | string) {
    const response = yield call(this.xDelete, `/api/users/${id}`);

    yield put({
      type: DELETE_ENTITIES,
      payload: { users: { [id]: true } },
    });

    return response.data;
  }
}

export const selectUsersList = (state: RootState) =>
  Object.values(state.entities.users ?? {});
