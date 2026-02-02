import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const UserCourseService = {
  async getAll() {
    const userCourses = await db.UserCourse.findAll({ raw: true });
    return serializeDates(userCourses);
  },
};
