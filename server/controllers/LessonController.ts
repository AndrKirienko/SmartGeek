import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class LessonController extends BaseController {
  @GET("/api/lessons")
  @GET("/lessons")
  public getAll() {
    return this.di.LessonService.getAll();
  }
}
