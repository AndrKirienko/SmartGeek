import { createContext, useContext } from "react";
import { AwilixContainer } from "awilix";
import { IEntityContainer } from "@/client/store/entities";

export const ContainerContext =
  createContext<AwilixContainer<IEntityContainer> | null>(null);

export function useContainer(): AwilixContainer<IEntityContainer> {
  const container = useContext(ContainerContext);
  return container;
}
