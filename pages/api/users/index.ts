import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { UserController } = container.cradle;

router.get(UserController.getAll).post(UserController.save);

export default router.handler(routerOptions);
