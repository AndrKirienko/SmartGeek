import { CourseService } from "@services/course.service";
import { createDefaultRouter, routerOptions } from "@api/router";

const router = createDefaultRouter();

router.get(async (req, res) => {
  const { id } = req.query;

  const courseId = Number(id);
  if (isNaN(courseId)) {
    return res.status(404).json({ message: "Course not found" });
  }

  const course = await CourseService.getById(courseId);

  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  return res.status(200).json(course);
});

export default router.handler(routerOptions);
