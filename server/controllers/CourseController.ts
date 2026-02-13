import BaseController from "@utils/BaseController";
import { NextApiRequest } from "next";

export class CourseController extends BaseController {
  constructor(opts: any) {
    super(opts);
  }

  public getAll() {
    const { CourseService } = this.di;

    return CourseService.getAll();
  }

  public getById(req: NextApiRequest) {
    const { CourseService } = this.di;
    
    const id = Number(req.query.id);

    if (!id || isNaN(id)) throw new Error("Invalid ID");

    return CourseService.getById(id);
  }
}
