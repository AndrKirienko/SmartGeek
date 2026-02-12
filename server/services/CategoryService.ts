import BaseContext from "@server/di/BaseContext";

export class CategoryService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { CategoryModel } = this.di;

    return await CategoryModel.findAll({ raw: true });
  }

  public async getActiveCategories(): Promise<any> {
    const { CategoryModel, CourseModel } = this.di;

    return await CategoryModel.findAll({
      include: [
        {
          model: CourseModel,
          where: {
            status: "published",
          },
          attributes: [],
          required: true,
        },
      ],
      group: ["Category.id"],
      raw: true,
    });
  }
}
