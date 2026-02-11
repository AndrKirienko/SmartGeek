import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class UserCourseController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(req: NextApiRequest, res: NextApiResponse): void {
    const { UserCourseService } = this.di;

    UserCourseService.getAll()
      .then((data: any) => {
        return res.status(200).json(data);
      })
      .catch((error: any) => {
        return res.status(500).json({ error: error.message });
      });
  }
}
