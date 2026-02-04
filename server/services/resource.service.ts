import db from "@server/models";
import { serializeDates } from "@utils/serialize";

export const ResourceService = {
  async getAll() {
    const resources = await db.Resource.findAll({ raw: true });
    return serializeDates(resources);
  },
};
