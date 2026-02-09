import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class UserCourseController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  getAll = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const courses = await this.di.UserCourseService.getAll();
      res.status(200).json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}
