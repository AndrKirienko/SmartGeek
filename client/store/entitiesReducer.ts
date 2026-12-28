import { combineReducers } from "redux";
import { HYDRATE } from "next-redux-wrapper";
import {
  ENTITY_SLICES,
  type Entities,
  type EntitySlice,
} from "@/client/store/entitySlices";

export const ADD_ENTITIES = "ADD_ENTITIES";
export const DELETE_ENTITIES = "DELETE_ENTITIES";
export const DELETE_ALL = "DELETE_ALL";

export type EntitiesAction =
  | { type: typeof HYDRATE; payload: any }
  | { type: typeof ADD_ENTITIES; payload: Partial<Entities> }
  | { type: typeof DELETE_ENTITIES; payload: Partial<Entities> }
  | { type: typeof DELETE_ALL };

function entityReducer<K extends EntitySlice>(collectionName: K) {
  return (
    collection: Entities[K] = {} as Entities[K],
    action: EntitiesAction
  ): Entities[K] => {
    if (action.type === DELETE_ALL) return {} as Entities[K];

    const payload =
      action.type === HYDRATE ? action.payload?.entities : action.payload;

    const newEntities = payload?.[collectionName];
    if (!newEntities) return collection;

    switch (action.type) {
      case HYDRATE:
      case ADD_ENTITIES:
        return { ...collection, ...newEntities };

      case DELETE_ENTITIES:
        return Object.fromEntries(
          Object.entries(collection).filter(
							([id]) => !Object.hasOwn(newEntities as object, id)
          )
        ) as Entities[K];

      default:
        return collection;
    }
  };
}

export const entitiesReducer = combineReducers(
  (Object.keys(ENTITY_SLICES) as EntitySlice[]).reduce((reducers, slice) => {
    reducers[slice] = entityReducer(slice);
    return reducers;
  }, {} as { [K in EntitySlice]: ReturnType<typeof entityReducer<K>> })
);

export type EntitiesState = ReturnType<typeof entitiesReducer>;
