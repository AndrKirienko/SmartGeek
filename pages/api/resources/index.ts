import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { ResourceController } = container.cradle;

router.get(ResourceController.getAll);

export default router.handler(routerOptions);
