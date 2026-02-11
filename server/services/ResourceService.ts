import BaseContext from "@server/di/BaseContext";

export class ResourceService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { ResourceModel } = this.di;
    
    return ResourceModel.findAll({ raw: true });
  }
}
