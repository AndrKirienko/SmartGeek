import { CategoryService } from "../../../server/services/category.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const categories = await CategoryService.getAll();
  res.status(200).json(categories);
});

export default router.handler(routerOptions);
