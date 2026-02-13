import BaseController from "@utils/BaseController";
import { NextApiRequest } from "next";

export class UserController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { UserService } = this.di;

    return UserService.getAll();
  }

  public getMentors() {
    const { UserService } = this.di;
    
    return UserService.getAllMentors();
  }

  public getMentorById(req: NextApiRequest) {
    const { UserService } = this.di;
    const { id } = req.query;

    const mentorId = Number(id);
    if (!mentorId) {
      throw new Error("Invalid id");
    }

    return UserService.getMentorWithCourses(mentorId);
  }

  public save(req: NextApiRequest) {
    const { UserService } = this.di;
    const {
      body,
      query: { id },
    } = req;

    if (!body.first_name || !body.last_name || !body.email) {
      throw new Error("Invalid data");
    }

    const mentorId = id ? Number(id) : null;

    return UserService.save(mentorId, body);
  }

  public delete(req: NextApiRequest) {
    const { UserService } = this.di;
    const { id } = req.query;

    const mentorId = Number(id);

    if (!mentorId) {
      throw new Error("Invalid id");
    }

    return UserService.delete(mentorId);
  }
}
