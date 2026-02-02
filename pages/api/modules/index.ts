import { ModuleService } from "@services/module.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const modules = await ModuleService.getAll();
  res.status(200).json(modules);
});

export default router.handler(routerOptions);
