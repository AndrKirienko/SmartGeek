import { container } from "@server/di/container";

export default container.resolve("MessageController").handler("/api/messages");
