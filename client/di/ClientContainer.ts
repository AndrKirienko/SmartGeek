import { createContainer, InjectionMode } from "awilix";
import { entities, type IEntityContainer } from "@/client/store/entities";

export interface IClientContainer extends IEntityContainer {}

const clientContainer = createContainer<IEntityContainer>({
  injectionMode: InjectionMode.PROXY,
});

clientContainer.register({ ...entities });

export { clientContainer };
