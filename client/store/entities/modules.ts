import { schema } from "normalizr";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class Module extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("modules", {
      Courses: new schema.Entity("courses"),
    });
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/modules");
  }
}
