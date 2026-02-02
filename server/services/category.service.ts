import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const CategoryService = {
  async getAll() {
    const categories = await db.Category.findAll({ raw: true });
    return serializeDates(categories);
  },
  async getActiveCategories() {
    const categories = await db.Category.findAll({
      include: [
        {
          model: db.Course,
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
  },
};
