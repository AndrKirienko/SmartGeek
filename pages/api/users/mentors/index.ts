import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const userController = container.resolve("userController");

router.get(userController.getMentors).post(userController.createMentor);

export default router.handler(routerOptions);
