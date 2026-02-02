import db from "@server/models";
import { serializeDates } from "@server/utils/serialize";

export const MessageService = {
  async getAll() {
    const messages = await db.Message.findAll({ raw: true });
    return serializeDates(messages);
  },
};
