import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { ModuleController } = container.cradle;

router.get(ModuleController.getAll);

export default router.handler(routerOptions);
