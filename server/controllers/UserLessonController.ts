import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class UserLessonController extends BaseController {
  @GET("/api/user_lessons")
  @GET("/user_lessons")
  public getAll() {
    return this.di.UserLessonService.getAll();
  }
}
