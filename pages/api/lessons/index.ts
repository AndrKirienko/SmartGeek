import { LessonService } from "@services/lesson.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const lessons = await LessonService.getAll();
  res.status(200).json(lessons);
});

export default router.handler(routerOptions);
