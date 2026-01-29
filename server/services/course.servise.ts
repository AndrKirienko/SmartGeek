import db from "../models";
import { serializeDates } from "../utils/serialize";

export const CourseService = {
  async getAll() {
    const courses = await db.Course.findAll({
      include: [
        {
          model: db.Category,
          attributes: ["id", "title"],
        },
      ],
      raw: true,
      nest: true,
    });
    return serializeDates(courses);
  },
  async getAllPublished() {
    const courses = await db.Course.findAll({
      where: {
        status: "published",
      },
      include: [
        {
          model: db.Category,
          attributes: ["id", "title"],
        },
      ],
      raw: true,
      nest: true,
    });
    return serializeDates(courses);
  },
};
