import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";
import { ControllerException } from "@server/exceptions/ControllerException";

export class CourseController extends BaseController {
  @GET("/api/courses")
  @GET("/courses")
  public getAll() {
    return this.di.CourseService.getAll();
  }

  @GET("/api/courses/[id]")
  @GET("/courses/[id]")
  public getById({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new ControllerException("Invalid course ID", 400, "INVALID_ID");
    }

    return this.di.CourseService.getById(id);
  }
}
