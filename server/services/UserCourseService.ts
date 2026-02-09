import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class UserCourseService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }
  async getAll() {
    const userCourses = await this.di.UserCourseModel.findAll({ raw: true });
    return serializeDates(userCourses);
  }
}
