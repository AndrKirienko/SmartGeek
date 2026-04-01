import "reflect-metadata";
import { SAGA_ACTIONS_KEY } from "@utils/constants/metadata";

export function action() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const existing: string[] =
      Reflect.getMetadata(SAGA_ACTIONS_KEY, target) ?? [];

    if (!existing.includes(propertyKey)) {
      Reflect.defineMetadata(
        SAGA_ACTIONS_KEY,
        [...existing, propertyKey],
        target
      );
    }

    return descriptor;
  };
}
