import BaseContext from "@server/di/BaseContext";

export class MessageService extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(): Promise<any> {
    const { MessageModel } = this.di;
    
    return MessageModel.findAll({ raw: true });
  }
}
