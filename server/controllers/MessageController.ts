import BaseController from "@utils/BaseController";

export class MessageController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { MessageService } = this.di;
    
    return MessageService.getAll();
  }
}
