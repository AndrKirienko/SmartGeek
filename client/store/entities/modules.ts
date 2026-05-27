import { schema } from "normalizr";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class Module extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    const lessonEntity = new schema.Entity("lessons");
    const moduleEntity = new schema.Entity("modules");

    moduleEntity.define({
      Courses: new schema.Entity("courses"),
      Lessons: [lessonEntity],
    });

    this.initSchema("modules", moduleEntity);
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/modules");
  }

  @action()
  public *save(payload: any) {
    yield* this.xSave(`/api/modules/${payload.id}`, payload);
  }
}