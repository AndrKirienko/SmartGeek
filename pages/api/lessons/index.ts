import { LessonService } from "../../../server/services/lesson.service";
import { createDefaultRouter, routerOptions } from "../router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const lessons = await LessonService.getAll();
  res.status(200).json(lessons);
});

export default router.handler(routerOptions);
