import "reflect-metadata";
import { EntitySlice } from "@/client/store/entitySlices";
import { SSR_ENTITY_KEY } from "@/utils/constants/metadata";

export function REDUCER(entity: EntitySlice) {
  return (constructor) =>
    Reflect.defineMetadata(SSR_ENTITY_KEY, entity, constructor);
}
