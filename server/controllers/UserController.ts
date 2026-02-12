import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class UserController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;

    UserService.getAll()
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }

  public getMentors(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;

    UserService.getAllMentors()
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }

  public getMentorById(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;
    const { id } = req.query;

    const mentorId = Number(id);
    if (!mentorId) {
      return res.status(400).json({ error: "Invalid id" });
    }
    UserService.getMentorWithCourses(mentorId)
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(404).json({ error: error.message });
      });
  }

  public save(req: NextApiRequest, res: NextApiResponse) {
    const { UserService } = this.di;

    const {
      body,
      query: { id },
    } = req;

    if (!body.first_name || !body.last_name || !body.email) {
      console.log("there");
      return res.status(400).json({ error: "Invalid data" });
    }

    const mentorId = id ? Number(id) : null;

    UserService.save(mentorId, body)
      .then((data) => {
        const status = mentorId ? 200 : 201;
        return res.status(status).json(data);
      })
      .catch((error) => {
        const statusCode = error.message.includes("not found") ? 404 : 400;
        return res.status(statusCode).json({ error: error.message });
      });
  }

  public deleteMentor(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;
    const { id } = req.query;

    const mentorId = Number(id);

    if (!mentorId) {
      return res.status(400).json({ error: "Invalid id" });
    }

    UserService.deleteMentor(mentorId)
      .then((data: any) => {
        return res.status(200).json({ success: true });
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }
}
