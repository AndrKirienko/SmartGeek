import db from "../models";
import { serializeDates } from "../utils/serialize";

export const CourseService = {
  async getAll() {
    const courses = await db.Course.findAll({ raw: true });
    return serializeDates(courses);
  },
  async getAllPublished() {
    const courses = await db.Course.findAll({
      where: {
        status: "published",
      },
      raw: true,
    });
    return serializeDates(courses);
  },
};
