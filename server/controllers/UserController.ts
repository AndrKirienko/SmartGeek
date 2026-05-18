import { GET, POST, PUT, DELETE } from "@server/decorators";
import { REDUCER } from "@server/decorators/reducer";
import BaseController from "@utils/BaseController";
import { registerSchema } from "@/utils/validation/authSchema";
import { idQuerySchema } from "@utils/validation/commonSchemas";
import { QUERY, BODY } from "@server/decorators/request";

@REDUCER("users")
export class UserController extends BaseController {
  @GET("/api/users")
  public getAll() {
    return this.di.UserService.getAll();
  }

  @GET("/api/users/mentors")
  @GET("/mentors")
  public getMentors() {
    this.message("Mentors fetched successfully");
    return this.di.UserService.getAllMentors();
  }

  @GET("/api/users/mentors/[id]")
  @GET("/mentors/[id]")
  @QUERY(idQuerySchema)
  public getMentorById({ query: { id } }) {
    return this.di.UserService.getMentorWithCourses(id).then((mentor) => {
      this.message("Mentor fetched: " + mentor.first_name);
      return mentor;
    });
  }

  @POST("/api/users")
  @PUT("/api/users/[id]")
  @BODY(registerSchema)
  public save({ body }) {
    return this.di.UserService.save(body);
  }

  @DELETE("/api/users/[id]")
  @QUERY(idQuerySchema)
  public delete({ query: { id } }) {
    return this.di.UserService.delete(id);
  }
}
