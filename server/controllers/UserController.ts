import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class UserController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  getAll = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const data = await this.di.UserService.getAll();
      res.status(200).json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  getMentors = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const data = await this.di.UserService.getAllMentors();
      res.status(200).json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  getMentorById = async (req: NextApiRequest, res: NextApiResponse) => {
    const id = Number(req.query.id);
    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    try {
      const mentor = await this.di.UserService.getMentorWithCourses(id);
      res.status(200).json(mentor);
    } catch (error: any) {
      res.status(404).json({ error: error.message });
    }
  };

  createMentor = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const newMentor = await this.di.UserService.createMentor(req.body);
      return res.status(201).json(newMentor);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  };

  updateMentor = async (req: NextApiRequest, res: NextApiResponse) => {
    const id = Number(req.query.id);
    const { first_name, last_name, email } = req.body;

    if (!id || !first_name || !last_name || !email) {
      return res.status(400).json({ error: "Invalid data" });
    }

    try {
      const updatedMentor = await this.di.UserService.updateMentor(id, {
        first_name,
        last_name,
        email,
      });

      res.status(200).json(updatedMentor);
    } catch (error: any) {
      console.error(error);
      res
        .status(500)
        .json({ error: error.message || "Failed to update mentor" });
    }
  };

  deleteMentor = async (req: NextApiRequest, res: NextApiResponse) => {
    const id = Number(req.query.id);

    if (!id) {
      return res.status(400).json({ error: "Invalid id" });
    }

    try {
      await this.di.UserService.deleteMentor(id);
      return res.status(200).json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };
}
