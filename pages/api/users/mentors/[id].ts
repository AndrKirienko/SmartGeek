import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

const { UserController } = container.cradle;

router
  .get(UserController.getMentorById)
  .delete(UserController.deleteMentor)
  .put(UserController.updateMentor);

export default router.handler(routerOptions);
