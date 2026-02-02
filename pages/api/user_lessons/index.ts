import { UserLessonService } from "@services/userLesson.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const userLessons = await UserLessonService.getAll();
  res.status(200).json(userLessons);
});

export default router.handler(routerOptions);
