import { container } from "@server/di/container";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();
const { UserCourseController } = container.cradle;

router.get(UserCourseController.getAll);

export default router.handler(routerOptions);
