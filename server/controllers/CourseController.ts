import { GET } from "@server/decorators";
import { validate } from "@server/middlewares/validate";
import { USE } from "@server/decorators/use";
import BaseController from "@utils/BaseController";
import { idQuerySchema } from "@utils/validation/commonSchemas";
import { REQUEST_SOURCES } from "@utils/constants/requestSources";

const { QUERY } = REQUEST_SOURCES;

export class CourseController extends BaseController {
  @GET("/api/courses")
  @GET("/courses")
  public getAll() {
    return this.di.CourseService.getAll();
  }

  @GET("/api/courses/[id]")
  @GET("/courses/[id]")
  @USE(validate(idQuerySchema, QUERY))
  public getById({ query: { id } }) {
    return this.di.CourseService.getById(id);
  }
}
