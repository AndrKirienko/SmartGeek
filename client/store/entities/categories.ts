import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "@/client/store/index";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class Category extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("categories");
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/categories");
  }
}

export const selectCategoriesList = createSelector(
  (state: RootState) => state.entities.categories ?? {},
  (categories) => Object.values(categories) as any[]
);
