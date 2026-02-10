import { createContainer, asClass, InjectionMode, asValue } from "awilix";
import config, { AppConfigType } from "@/config";
import { Database } from "@server/db_connection";
import { models, setupAssociations, IModelContainer } from "@server/models";
import { services, IServiceContainer } from "@services/index";
import { controllers, IControllerContainer } from "@server/controllers";

export interface IServerContainer
  extends IModelContainer,
    IServiceContainer,
    IControllerContainer {
  config: AppConfigType;
  database: Database;
}

const container = createContainer<IServerContainer>({
  injectionMode: InjectionMode.PROXY,
});

container.register({
  config: asValue(config),
  database: asClass(Database).singleton(),
  ...models,
  ...controllers,
  ...services,
});

setupAssociations(container.cradle);

export { container };
