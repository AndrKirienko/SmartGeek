import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { CourseController } = container.cradle;

router.get(CourseController.getAll);

export default router.handler(routerOptions);
