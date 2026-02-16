import { container } from "@server/di/container";

export default container.resolve("ModuleController").handler("/api/modules");
