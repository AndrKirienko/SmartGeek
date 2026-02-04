import db from "@server/models";
import { serializeDates } from "@utils/serialize";

export const UserCourseService = {
  async getAll() {
    const userCourses = await db.UserCourse.findAll({ raw: true });
    return serializeDates(userCourses);
  },
};
