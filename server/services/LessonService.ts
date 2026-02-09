import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class LessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const lessons = await this.di.LessonModel.findAll({ raw: true });
    return serializeDates(lessons);
  }
}
