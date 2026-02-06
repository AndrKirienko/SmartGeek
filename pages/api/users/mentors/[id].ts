import { createDefaultRouter, routerOptions } from "@api/router";
import { container } from "@server/di/container";

const router = createDefaultRouter();
const userController = container.resolve("userController");

router
  .get(userController.getMentorById)
  .delete(userController.deleteMentor)
  .put(userController.updateMentor);

export default router.handler(routerOptions);
