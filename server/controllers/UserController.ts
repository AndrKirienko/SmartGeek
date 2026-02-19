import { GET, POST, PUT, DELETE } from "@server/decorators";
import BaseController from "@utils/BaseController";
import { ControllerException } from "../exceptions/ControllerException";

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

  @GET("/api/users/mentors/:id")
  @GET("/mentors/:id")
  public getMentorById({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new ControllerException("Invalid mentor ID", 400, "INVALID_ID");
    }

    return this.di.UserService.getMentorWithCourses(id);
  }

  @POST("/api/users")
  @PUT("/api/users/:id")
  public save({ params, body }) {
    const id = params?.id ? Number(params.id) : null;

    if (!body.first_name || !body.last_name || !body.email) {
      throw new ControllerException("Invalid data", 400, "INVALID_DATA");
    }

    return this.di.UserService.save(id, body);
  }

  @DELETE("/api/users/:id")
  public delete({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new ControllerException("Invalid data", 400, "INVALID_ID");
    }

    return this.di.UserService.delete(id);
  }
}
