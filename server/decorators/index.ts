import "reflect-metadata";

const ROUTES_KEY = Symbol("routes");

export type RouteMetadata = {
  method: string;
  path: string;
  handlerName: string;
};

function createMethodDecorator(method: string) {
  return function (path: string) {
    return (target: any, propertyKey: string): void => {
      const existingRoutes: RouteMetadata[] =
        Reflect.getMetadata(ROUTES_KEY, target) || [];

      existingRoutes.push({
        method,
        path,
        handlerName: propertyKey,
      });

      Reflect.defineMetadata(ROUTES_KEY, existingRoutes, target);
    };
  };
}

export const GET = createMethodDecorator("GET");
export const POST = createMethodDecorator("POST");
export const PUT = createMethodDecorator("PUT");
export const DELETE = createMethodDecorator("DELETE");

export { ROUTES_KEY };
