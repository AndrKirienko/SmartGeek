import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";
import { REDUCER } from "../decorators/reducer";

@REDUCER("messages")
export class MessageController extends BaseController {
  @GET("/api/messages")
  @GET("/messages")
  public getAll() {
    return this.di.MessageService.getAll();
  }
}
