import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";
import { Sequelize } from "sequelize";

export class CourseService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const courses = await this.di.CourseModel.findAll({
      include: [
        {
          model: this.di.CategoryModel,
          attributes: ["id", "title"],
        },
        {
          model: this.di.UserModel,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: this.di.ModuleModel,
          attributes: [],
          include: [
            {
              model: this.di.LessonModel,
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
  }

  async getById(id: number) {
    const course = await this.di.CourseModel.findByPk(id, {
      include: [
        { model: this.di.CategoryModel },
        {
          model: this.di.UserModel,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: this.di.ModuleModel,
          separate: true,
          order: [["module_order", "ASC"]],
          include: [
            {
              model: this.di.LessonModel,
              separate: true,
              order: [["lesson_order", "ASC"]],
            },
          ],
        },
      ],
    });

    if (!course) return null;

    return serializeDates(course);
  }
}
