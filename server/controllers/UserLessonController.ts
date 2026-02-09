import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class UserLessonController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  getAll = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const courses = await this.di.UserLessonService.getAll();
      res.status(200).json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}
