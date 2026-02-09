import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class ResourceService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const resources = await this.di.ResourceModel.findAll({ raw: true });
    return serializeDates(resources);
  }
}
