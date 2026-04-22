import { combineReducers } from "@reduxjs/toolkit";
import { mentorsReducer } from "@/client/store/entities/mentors";
import { authReducer } from "@/client/store/entities/auth";
import { categoriesReducer } from "@/client/store/entities/categories";

type EntitiesMap = Record<string, Record<string, any>>;

const initialState: EntitiesMap = {};

export function entitiesReducer(
  state: EntitiesMap = initialState,
  action: { type: string; payload?: any }
): EntitiesMap {
  if (action.type.endsWith("_RESULT") && action.payload?.entities) {
    return mergeEntities(state, action.payload.entities);
  }

  return state;
}

function mergeEntities(
  current: EntitiesMap,
  incoming: EntitiesMap
): EntitiesMap {
  const next = { ...current };

  for (const entityType of Object.keys(incoming)) {
    next[entityType] = {
      ...current[entityType],
      ...incoming[entityType],
    };
  }

  return next;
}
const rootReducer = combineReducers({
  entities: entitiesReducer,
  mentors: mentorsReducer,
  auth: authReducer,
  categories: categoriesReducer,
});

export default rootReducer;
