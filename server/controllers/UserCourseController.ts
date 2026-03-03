import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class UserCourseController extends BaseController {
  @GET("/api/user_courses")
  @GET("/user_courses")
  public getAll() {
    return this.di.UserCourseService.getAll();
  }
}
