import "reflect-metadata";
import { SAGA_ACTIONS_KEY } from "@utils/constants/metadata";
import BaseEntity from "@/client/di/BaseEntity";

export function action() {
  return function (target: object, methodName: string): void {
    let sagas: any = Reflect.getMetadata(SAGA_ACTIONS_KEY, BaseEntity) || [];
    sagas.push({ className: target.constructor.name, methodName });
    Reflect.defineMetadata(SAGA_ACTIONS_KEY, sagas, BaseEntity);
  };
}
