import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { CategoryController } = container.cradle;

router.get(CategoryController.getAll);

export default router.handler(routerOptions);
