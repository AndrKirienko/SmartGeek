import { Sequelize } from "sequelize";
import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const CourseService = {
  async getAll() {
    const courses = await db.Course.findAll({
      include: [
        {
          model: db.Category,
          attributes: ["id", "title"],
        },
        {
          model: db.User,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: db.Module,
          attributes: [],
          include: [
            {
              model: db.Lesson,
              attributes: [],
            },
          ],
        },
      ],
      attributes: {
        include: [
          [
            Sequelize.fn(
              "COUNT",
              Sequelize.fn("DISTINCT", Sequelize.col("Modules.id"))
            ),
            "modulesCount",
          ],
          [
            Sequelize.fn("COUNT", Sequelize.col("Modules.Lessons.id")),
            "lessonsCount",
          ],
        ],
      },
      group: ["Course.id", "Category.id", "User.id"],
      raw: true,
      nest: true,
    });

    return serializeDates(courses);
  },

  async getById(id: number) {
    const course = await db.Course.findByPk(id, {
      include: [
        { model: db.Category },
        {
          model: db.User,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: db.Module,
          separate: true,
          order: [["module_order", "ASC"]],
          include: [
            {
              model: db.Lesson,
              separate: true,
              order: [["lesson_order", "ASC"]],
            },
          ],
        },
      ],
    });

    if (!course) return null;

    return serializeDates(course);
  },
};
