import BaseContext from "@server/di/BaseContext";
import { Sequelize } from "sequelize";

export class CourseService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { CourseModel, CategoryModel, UserModel, ModuleModel, LessonModel } =
      this.di;

    return await CourseModel.findAll({
      include: [
        {
          model: CategoryModel,
          attributes: ["id", "title"],
        },
        {
          model: UserModel,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: ModuleModel,
          attributes: [],
          include: [
            {
              model: LessonModel,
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
  }

  public async getById(id: number): Promise<any> {
    const { CourseModel, CategoryModel, UserModel, ModuleModel, LessonModel } =
      this.di;

    const data = await CourseModel.findByPk(id, {
      include: [
        { model: CategoryModel },
        {
          model: UserModel,
          attributes: ["id", "first_name", "last_name", "avatar"],
        },
        {
          model: ModuleModel,
          separate: true,
          order: [["module_order", "ASC"]],
          include: [
            {
              model: LessonModel,
              separate: true,
              order: [["lesson_order", "ASC"]],
            },
          ],
        },
      ],
    });

    if (!data) {
      return null;
    }

    return data.toJSON();
  }
}
