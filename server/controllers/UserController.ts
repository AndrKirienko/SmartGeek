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

  public createMentor(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;
    const { body } = req;

    UserService.createMentor(body)
      .then((data: any) => {
        return res.status(201).json(data);
      })
      .catch((error: any) => {
        return res.status(400).json({ error: error.message });
      });
  }

  public updateMentor(req: NextApiRequest, res: NextApiResponse): void {
    const { UserService } = this.di;
    const { id } = req.query;

    const mentorId = Number(id);
    const { first_name, last_name, email } = req.body;

    if (!id || !first_name || !last_name || !email) {
      return res.status(400).json({ error: "Invalid data" });
    }

    UserService.updateMentor(mentorId, {
      first_name,
      last_name,
      email,
    })
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        res
          .status(500)
          .json({ error: error.message || "Failed to update mentor" });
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
