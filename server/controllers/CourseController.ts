import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class CourseController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  getAll = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const courses = await this.di.CourseService.getAll();
      res.status(200).json(courses);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  getById = async (req: NextApiRequest, res: NextApiResponse) => {
    const id = Number(req.query.id);
    if (!id || isNaN(id)) {
      return res.status(404).json({ message: "Course not found" });
    }

    try {
      const course = await this.di.CourseService.getById(id);

      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      return res.status(200).json(course);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  };
}
