import "reflect-metadata";

export type Middleware = (
  req: any,
  res: any,
  next: () => Promise<void>
) => Promise<void> | void;

export const USE = (middleware: Middleware | Middleware[]) => {
  return (target: any, propertyKey?: string) => {
    const prototype = propertyKey ? target : target.prototype;
    const key = propertyKey ?? "__class__";

    const middlewares = Array.isArray(middleware) ? middleware : [middleware];
    const existing: Middleware[] =
      Reflect.getMetadata("middlewares", prototype, key) ?? [];

    Reflect.defineMetadata(
      "middlewares",
      [...existing, ...middlewares],
      prototype,
      key
    );
  };
};
