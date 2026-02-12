import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { CourseController } = container.cradle;

router.get(CourseController.getById);

export default router.handler(routerOptions);
