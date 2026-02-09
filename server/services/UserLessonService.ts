import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class UserLessonService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }
  async getAll() {
    const userLessons = await this.di.UserLessonModel.findAll({ raw: true });
    return serializeDates(userLessons);
  }
}
