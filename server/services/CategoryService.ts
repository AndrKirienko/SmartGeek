import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class CategoryService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const categories = await this.di.CategoryModel.findAll({ raw: true });
    return serializeDates(categories);
  }
  async getActiveCategories() {
    const categories = await this.di.CategoryModel.findAll({
      include: [
        {
          model: this.di.CourseModel,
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

    return serializeDates(categories);
  }
}
