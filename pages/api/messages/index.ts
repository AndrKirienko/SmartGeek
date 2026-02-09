import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { MessageController } = container.cradle;

router.get(MessageController.getAll);

export default router.handler(routerOptions);
