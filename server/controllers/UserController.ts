import { GET, POST, PUT, DELETE } from "@server/decorators";
import BaseController from "@utils/BaseController";

export class UserController extends BaseController {
  @GET("/api/users")
  public getAll() {
    return this.di.UserService.getAll();
  }

  @GET("/api/users/mentors")
  @GET("/users/mentors")
  public getMentors() {
    return this.di.UserService.getAllMentors();
  }

  @GET("/api/users/mentors/:id")
  @GET("/users/mentors/:id")
  public getMentorById({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new Error("Invalid ID");
    }

    return this.di.UserService.getMentorWithCourses(id);
  }

  @POST("/api/users")
  @PUT("/api/users/:id")
  public save({ params, body }) {
    const id = params?.id ? Number(params.id) : null;

    if (!body.first_name || !body.last_name || !body.email) {
      throw new Error("Invalid data");
    }

    return this.di.UserService.save(id, body);
  }

  @DELETE("/api/users/:id")
  public delete({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new Error("Invalid ID");
    }

    return this.di.UserService.delete(id);
  }
}
