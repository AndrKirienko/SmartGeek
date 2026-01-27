import { ModuleService } from "../../../server/services/module.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const modules = await ModuleService.getAll();
  res.status(200).json(modules);
});

export default router.handler(routerOptions);
