import "reflect-metadata";

function createMethodDecorator(httpMethod: string) {
  return function (routeName: string = "*") {
    return (target: object, propertyKey: string): void => {
      let properties: any = Reflect.getMetadata(routeName, target);

      if (Array.isArray(properties?.[httpMethod])) {
        properties[httpMethod].push(propertyKey);
      } else {
        properties = { ...properties, [httpMethod]: [propertyKey] };
        Reflect.defineMetadata(routeName, properties, target);
      }
    };
  };
}

export const DELETE = createMethodDecorator("DELETE");
export const PUT = createMethodDecorator("PUT");
export const POST = createMethodDecorator("POST");
export const GET = createMethodDecorator("GET");
