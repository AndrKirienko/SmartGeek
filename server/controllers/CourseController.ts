import { GET } from "@/server/decorators";
import BaseController from "@utils/BaseController";

export class CourseController extends BaseController {
  @GET("/api/courses")
  @GET("/courses")
  public getAll() {
    return this.di.CourseService.getAll();
  }

  @GET("/api/courses/:id")
  @GET("/courses/:id")
  public getById({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new Error("Invalid ID");
    }

    return this.di.CourseService.getById(id);
  }
}
