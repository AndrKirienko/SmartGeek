import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";


export const LessonService = {
  async getAll() {
    const lessons = await db.Lesson.findAll({ raw: true });
    return serializeDates(lessons);
  },
};
