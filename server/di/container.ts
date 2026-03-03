import {
  createContainer,
  asClass,
  InjectionMode,
  asValue,
  asFunction,
} from "awilix";
import config from "@/config";
import { Database } from "@server/db_connection";
import { models, setupAssociations, IModelContainer } from "@server/models";
import { services, IServiceContainer } from "@services/index";
import { controllers, IControllerContainer } from "@server/controllers";
import { composeServerSideProps } from "@server/di/composeServerSideProps";

export interface IServerContainer
  extends IModelContainer,
    IServiceContainer,
    IControllerContainer {
  config;
  database: Database;
  composeServerSideProps: ReturnType<
    typeof import("@server/di/composeServerSideProps").composeServerSideProps
  >;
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
  composeServerSideProps: asFunction(composeServerSideProps).singleton(),
});

setupAssociations(container.cradle);

export { container };
