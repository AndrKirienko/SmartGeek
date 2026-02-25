import { GET, POST, PUT, DELETE } from "@server/decorators";
import { USE } from "@server/decorators/use";
import { validate } from "@server/middlewares/validate";
import BaseController from "@utils/BaseController";
import { saveUserSchema } from "@utils/validation/userSchema";
import { idQuerySchema } from "@utils/validation/commonSchemas";
import { REQUEST_SOURCES } from "@utils/constants/requestSources";

const { QUERY, BODY } = REQUEST_SOURCES;

export class UserController extends BaseController {
  @GET("/api/users")
  public getAll() {
    return this.di.UserService.getAll();
  }

  @GET("/api/users/mentors")
  @GET("/mentors")
  public getMentors() {
    return this.di.UserService.getAllMentors();
  }

  @GET("/api/users/mentors/[id]")
  @GET("/mentors/[id]")
  @USE(validate(idQuerySchema, QUERY))
  public getMentorById({ query: { id } }) {
    return this.di.UserService.getMentorWithCourses(id);
  }

  @POST("/api/users")
  @PUT("/api/users/[id]")
  @USE(validate(saveUserSchema, BODY))
  public save({ body }) {
    return this.di.UserService.save(body);
  }

  @DELETE("/api/users/[id]")
  @USE(validate(idQuerySchema, QUERY))
  public delete({ query: { id } }) {
    return this.di.UserService.delete(id);
  }
}
