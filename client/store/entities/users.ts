import { schema } from "normalizr";
import BaseEntity from "@/client/di/BaseEntity";
import { action } from "@/client/decorators/action";

export class User extends BaseEntity {
  constructor(opts: any) {
    super(opts);
    this.initSchema("users", {
      Courses: new schema.Entity("courses"),
    });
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
