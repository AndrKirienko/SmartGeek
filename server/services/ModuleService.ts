import BaseContext from "@server/di/BaseContext";

export class ModuleService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { ModuleModel } = this.di;
    
    return ModuleModel.findAll({ raw: true });
  }
}
