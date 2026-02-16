import { container } from "@server/di/container";

export default container.resolve("LessonController").handler("/api/lessons");
