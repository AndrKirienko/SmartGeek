import { container } from "@server/di/container";

export default container
  .resolve("UserCourseController")
  .handler("/api/user_courses");
