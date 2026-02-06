import { createContainer, asClass, InjectionMode } from "awilix";
import { Config } from "@database/config/config";
import { Database } from "@server/db_connection";
import { Models } from "@server/models/index";
import { UserService } from "@services/user.service";
import { UserController } from "@server/controllers/user.controller";

const container = createContainer({
  injectionMode: InjectionMode.PROXY,
});

container.register({
  config: asClass(Config).singleton(),
  database: asClass(Database).singleton(),
  db: asClass(Models).singleton(),
  userService: asClass(UserService).singleton(),
  userController: asClass(UserController).singleton(),
});

export { container };
