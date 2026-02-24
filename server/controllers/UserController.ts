import { StatusCodes, ReasonPhrases } from "http-status-codes";
import { GET, POST, PUT, DELETE } from "@server/decorators";
import BaseController from "@utils/BaseController";
import { ControllerException } from "../exceptions/ControllerException";
import { USE } from "@server/decorators/use";

@USE(async (_req, _res, next) => {
  console.log("UserController class log");
  return next();
})
export class UserController extends BaseController {
  @GET("/api/users")
  @GET("/courses/[id]")
  @USE(async (_req, _res, next) => {
    console.info("UserController method log");
    return next();
  })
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
  public getMentorById({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new ControllerException(
        ReasonPhrases.BAD_REQUEST,
        StatusCodes.BAD_REQUEST
      );
    }

    return this.di.UserService.getMentorWithCourses(id);
  }

  @POST("/api/users")
  @PUT("/api/users/[id]")
  public save({ params, body }) {
    const id = params?.id ? Number(params.id) : null;

    if (!body.first_name || !body.last_name || !body.email) {
      throw new ControllerException(
        ReasonPhrases.BAD_REQUEST,
        StatusCodes.BAD_REQUEST
      );
    }

    return this.di.UserService.save(id, body);
  }

  @DELETE("/api/users/[id]")
  public delete({ params }) {
    const id = Number(params.id);

    if (!id || Number.isNaN(id)) {
      throw new ControllerException(
        ReasonPhrases.BAD_REQUEST,
        StatusCodes.BAD_REQUEST
      );
    }

    return this.di.UserService.delete(id);
  }
}
