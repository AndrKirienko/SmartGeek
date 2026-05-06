import { createSelector } from "@reduxjs/toolkit";
import BaseEntity from "@/client/di/BaseEntity";
import { RootState } from "@/client/store/index";
import { action } from "@/client/decorators/action";

export class User extends BaseEntity {
  constructor(opts: any) {
    super(opts);
    this.initSchema("users");
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/users/mentors");
  }

  @action()
  public *save(payload: any) {
    yield* this.xSave(`/api/users/${payload.id}`, payload);
  }

  @action()
  public *delete(id: number | string) {
    yield* this.xDelete(`/api/users/${id}`);
  }
}

export const selectUsersList = createSelector(
  (state: RootState) => state.entities.users ?? {},
  (users) => Object.values(users)
);
