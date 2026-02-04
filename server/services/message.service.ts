import db from "@server/models";
import { serializeDates } from "@utils/serialize";

export const MessageService = {
  async getAll() {
    const messages = await db.Message.findAll({ raw: true });
    return serializeDates(messages);
  },
};
