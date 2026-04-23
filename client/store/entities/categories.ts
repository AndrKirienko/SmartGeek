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

export const selectCategoriesList = (state: RootState) =>
  Object.values(state.entities.categories);
