import { container } from "@server/di/container";

export default container
  .resolve("CourseController")
  .handler("/api/courses/:id");
