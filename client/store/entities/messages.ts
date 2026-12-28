import { action } from "@/client/decorators/action";
import BaseEntity from "@/client/di/BaseEntity";

export class Message extends BaseEntity {
  constructor(opts: any) {
    super(opts);

    this.initSchema("messages");
  }

  @action()
  public *read(_payload: void) {
    yield* this.xRead("/api/messages");
  }
}
