import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { UserLessonController } = container.cradle;

router.get(UserLessonController.getAll);

export default router.handler(routerOptions);
