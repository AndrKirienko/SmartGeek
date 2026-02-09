import { serializeDates } from "@utils/serialize";
import BaseContext from "@server/di/BaseContext";

export class ModuleService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  async getAll() {
    const modules = await this.di.ModuleModel.findAll({ raw: true });
    return serializeDates(modules);
  }
}
