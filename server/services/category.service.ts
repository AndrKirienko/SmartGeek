import db from "../models";
import { serializeDates } from "../utils/serialize";


export const CategoryService = {
  async getAll() {
    const categories = await db.Category.findAll({ raw: true });
    return serializeDates(categories);
  },
};
