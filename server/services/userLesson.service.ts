import db from "@server/models";
import { serializeDates } from "@utils/serialize";

export const UserLessonService = {
  async getAll() {
    const userLessons = await db.UserLesson.findAll({ raw: true });
    return serializeDates(userLessons);
  },
};
