import { container } from "@server/di/container";

export default container
  .resolve("UserLessonController")
  .handler("/api/user_lessons");

