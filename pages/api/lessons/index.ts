import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { LessonController } = container.cradle;

router.get(LessonController.getAll);

export default router.handler(routerOptions);
