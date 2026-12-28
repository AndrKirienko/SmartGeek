import { useContext } from "react";
import { useDispatch } from "react-redux";
import { clientContainer, ContainerContext } from "@/client/di/ClientContainer";
import type { IEntityContainer } from "@/client/store/entities";
import { action } from "@/client/store/actions";
import BaseEntity from "../di/BaseEntity";

export default function useEntity<T extends keyof IEntityContainer>(
  entityName: T
): IEntityContainer[T] {
  const diFromContext = useContext(ContainerContext);
  const di = diFromContext ?? clientContainer;
  return di.resolve(entityName);
}

type FirstParam<Type> = Type extends (...args: infer P) => any
  ? P[0]
  : undefined;

export function useActions<T extends keyof IEntityContainer>(entityName: T) {
  const dispatch = useDispatch();
  const entity = useEntity(entityName);

  const actions = entity.actions as Omit<IEntityContainer[T], keyof BaseEntity>;

  const dispatches: {
    [K in keyof typeof actions]: (data?: FirstParam<any>) => any;
  } = {} as any;

  for (const key in actions) {
    dispatches[key as keyof typeof actions] = (data: any = {}) =>
      dispatch(action(actions[key] as string, data));
  }

  return dispatches;
}
