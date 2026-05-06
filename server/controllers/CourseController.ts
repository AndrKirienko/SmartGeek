import { GET } from "@server/decorators";
import BaseController from "@utils/BaseController";
import { idQuerySchema } from "@utils/validation/commonSchemas";
import { QUERY } from "@server/decorators/request";

export class CourseController extends BaseController {
  @GET("/api/courses")
  @GET("/courses")
  @GET("/mentors")
  public getAll() {
    return this.di.CourseService.getAll();
  }

  @GET("/api/courses/[id]")
  @GET("/courses/[id]")
  @QUERY(idQuerySchema)
  public getById({ query: { id } }) {
    return this.di.CourseService.getById(id);
  }
}
