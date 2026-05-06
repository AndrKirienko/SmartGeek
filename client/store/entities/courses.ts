import { createSelector } from "@reduxjs/toolkit";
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
    yield* this.xRead("/api/courses");
  }
}

export const selectCoursesList = createSelector(
  (state: RootState) => state.entities.courses ?? {},
  (courses) => Object.values(courses) as any[]
);
