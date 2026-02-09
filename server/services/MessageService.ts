import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class MessageService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const messages = await this.di.MessageModel.findAll({ raw: true });
    return serializeDates(messages);
  }
}
