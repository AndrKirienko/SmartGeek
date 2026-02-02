import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const UserLessonService = {
  async getAll() {
    const userLessons = await db.UserLesson.findAll({ raw: true });
    return serializeDates(userLessons);
  },
};
