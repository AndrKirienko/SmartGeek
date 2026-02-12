import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class CategoryController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  public getAll(req: NextApiRequest, res: NextApiResponse): void {
    const { CategoryService } = this.di;
    
    CategoryService.getAll()
      .then((data: any) => {
        res.status(200).json(data);
      })
      .catch((error: any) => {
        res.status(500).json({ error: error.message });
      });
  }
}
