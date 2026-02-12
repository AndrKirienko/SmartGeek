import BaseContext from "@server/di/BaseContext";

export class ModuleService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { ModuleModel } = this.di;

    return await ModuleModel.findAll({ raw: true });
  }
}
