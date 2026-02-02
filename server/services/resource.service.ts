import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const ResourceService = {
  async getAll() {
    const resources = await db.Resource.findAll({ raw: true });
    return serializeDates(resources);
  },
};
