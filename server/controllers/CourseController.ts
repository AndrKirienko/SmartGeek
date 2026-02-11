import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class CourseController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(req: NextApiRequest, res: NextApiResponse): void {
    const { CourseService } = this.di;

    CourseService.getAll()
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }

  public getById(req: NextApiRequest, res: NextApiResponse): void {
    const { CourseService } = this.di;
    const { id } = req.query;

    const courseId = Number(id);

    if (!courseId || isNaN(courseId)) {
      return res.status(404).json({ error: "Course not found" });
    }

    CourseService.getById(courseId)
      .then((data: any) => {
        if (!data) {
          return res.status(404).json({ error: "Course not found" });
        }

        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }
}
