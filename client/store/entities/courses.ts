import { schema } from "normalizr";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class Course extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("courses", {
      User: new schema.Entity("users"),
      Category: new schema.Entity("categories"),
      Modules: [new schema.Entity("modules")],
    });
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/courses");
  }
}
