import { UserCourseService } from "../../../server/services/userCourse.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const userCourses = await UserCourseService.getAll();
  res.status(200).json(userCourses);
});

export default router.handler(routerOptions);
