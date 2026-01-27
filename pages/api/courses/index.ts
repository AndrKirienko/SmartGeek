import { CourseService } from "../../../server/services/course.servise";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const courses = await CourseService.getAll();
  res.status(200).json(courses);
});

export default router.handler(routerOptions);
