import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { UserController } = container.cradle;

router.get(UserController.getMentors).post(UserController.createMentor);

export default router.handler(routerOptions);
