import BaseContext from "@server/di/BaseContext";

export class ResourceService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { ResourceModel } = this.di;

    return await ResourceModel.findAll({ raw: true });
  }
}
