import { combineReducers } from "redux";

export interface Entities {
  courses: Record<string, any>;
  users: Record<string, any>;
  categories: Record<string, any>;
}

export const ADD_ENTITIES = "ADD_ENTITIES";
export const DELETE_ENTITIES = "DELETE_ENTITIES";
export const DELETE_ALL = "DELETE_ALL";

export type EntitiesAction =
  | { type: typeof ADD_ENTITIES; payload: Partial<Entities> }
  | { type: typeof DELETE_ENTITIES; payload: Partial<Entities> }
  | { type: typeof DELETE_ALL };

function entityReducer<K extends keyof Entities>(collectionName: K) {
  return (
    collection: Entities[K] = {} as Entities[K],
    action: EntitiesAction
  ): Entities[K] => {
    if (action.type === "DELETE_ALL") return {} as Entities[K];

    if (!action.payload || !(collectionName in action.payload)) {
      return collection;
    }

    const newEntities = action.payload[collectionName] as Entities[K];

    switch (action.type) {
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

export const entitiesReducer = combineReducers({
  courses: entityReducer("courses"),
  users: entityReducer("users"),
  categories: entityReducer("categories"),
});

export type EntitiesState = ReturnType<typeof entitiesReducer>;
