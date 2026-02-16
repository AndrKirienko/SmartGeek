import { container } from "@server/di/container";

export default container
  .resolve("ResourceController")
  .handler("/api/resources");
