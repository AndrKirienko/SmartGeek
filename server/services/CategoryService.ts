import BaseContext from "@server/di/BaseContext";

export class CategoryService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { CategoryModel } = this.di;

    return CategoryModel.findAll({ raw: true });
  }

  public getActiveCategories(): Promise<any> {
    const { CategoryModel, CourseModel } = this.di;

    return CategoryModel.findAll({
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
