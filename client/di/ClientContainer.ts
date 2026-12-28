import { createContainer, InjectionMode, AwilixContainer } from "awilix";
import { createContext, useContext } from "react";
import { entities, type IEntityContainer } from "@/client/store/entities";

export interface IClientContainer extends IEntityContainer {}

const clientContainer = createContainer<IEntityContainer>({
  injectionMode: InjectionMode.PROXY,
});

clientContainer.register({ ...entities });

export { clientContainer };

export const ContainerContext =
  createContext<AwilixContainer<IEntityContainer> | null>(null);

export function useContainer(): AwilixContainer<IEntityContainer> {
  return useContext(ContainerContext);
}
