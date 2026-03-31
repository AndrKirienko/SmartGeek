import "reflect-metadata";

const SAGA_ACTIONS_KEY = "saga:actions";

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
