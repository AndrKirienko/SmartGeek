import { schema } from "normalizr";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class Course extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    const lessonEntity = new schema.Entity("lessons");
    const moduleEntity = new schema.Entity("modules");

    moduleEntity.define({
      Lessons: [lessonEntity]
    });

    this.initSchema("courses", {
      User: new schema.Entity("users"),
      Category: new schema.Entity("categories"),
      Modules: [moduleEntity],
    });
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/courses");
  }
}
