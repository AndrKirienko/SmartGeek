import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class MessageController extends BaseController {
  @GET("/api/messages")
  public getAll() {
    return this.di.MessageService.getAll();
  }
}
