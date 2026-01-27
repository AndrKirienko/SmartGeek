import { ResourceService } from "../../../server/services/resource.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const resources = await ResourceService.getAll();
  res.status(200).json(resources);
});

export default router.handler(routerOptions);
