import BaseContext from "@server/di/BaseContext";
import { NextApiRequest, NextApiResponse } from "next";

export class CategoryController extends BaseContext {
  constructor(opts: any) {
    super(opts);
  }

  getAll = async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      const data = await this.di.CategoryService.getAll();
      res.status(200).json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}
