import BaseContext from "@server/di/BaseContext";

export class MessageService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public async getAll(): Promise<any> {
    const { MessageModel } = this.di;

    return await MessageModel.findAll({ raw: true });
  }
}
