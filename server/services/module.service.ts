import db from "@server/models";
import { serializeDates } from "@utils/serialize";

export const ModuleService = {
  async getAll() {
    const modules = await db.Module.findAll({ raw: true });
    return serializeDates(modules);
  },
};
