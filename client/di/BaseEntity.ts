import { StatusCodes } from "http-status-codes";
import { call, fork, put, take } from "redux-saga/effects";
import { normalize, schema, Schema } from "normalizr";
import { SAGA_ACTIONS_KEY } from "@utils/constants/metadata";
import BaseClientContext from "./BaseClientContext";
import { IEntityContainer } from "../store/entities";
import { clientContainer } from "./ClientContainer";
import { ADD_ENTITIES, DELETE_ENTITIES } from "../store/entitiesReducer";

export enum HTTP_METHOD {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

enum ActionType {
  GET = "GET",
  ADD = "ADD",
  DELETE = "DELETE",
}

const toActionPrefix = (className: string, key: string): string =>
  `${key.replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase()}_${className
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .toUpperCase()}`;

export default class BaseEntity extends BaseClientContext {
  private _schema: schema.Entity;
  protected _entityName: string | symbol;

  constructor(cradle: IEntityContainer) {
    super(cradle);
  }

  protected initSchema(
    key: string | symbol,
    definition?: Schema,
    options?: schema.EntityOptions
  ): void {
    this._entityName = key;
    this._schema = new schema.Entity(key as string, definition, options);
  }

  private *normalizedAction(
    responseData: any,
    type: ActionType,
    deletedId?: number | string
  ) {
    if (type === ActionType.DELETE) {
      yield put({
        type: DELETE_ENTITIES,
        payload: { [this._entityName as string]: { [deletedId!]: true } },
      });
      return;
    }

    const normalized = normalize(responseData, [this._schema]);
    yield put({ type: ADD_ENTITIES, payload: normalized.entities });
    return normalized.result;
  }

  public static getSagas() {
    const entries = Reflect.getMetadata(SAGA_ACTIONS_KEY, BaseEntity);

    return entries.map(({ className, methodName }) => {
      const instance = clientContainer.resolve(
        className as keyof IEntityContainer
      );
      const originalMethod = (instance as any)[methodName];
      const boundMethod = originalMethod.bind(instance);
      const prefix = toActionPrefix(className, methodName);

      const types = {
        REQUEST: `${prefix}_REQUEST`,
        RESULT: `${prefix}_RESULT`,
        ERROR: `${prefix}_ERROR`,
      };

      const actions = {
        request: (payload?: any) => ({ type: types.REQUEST, payload }),
        result: (payload?: any) => ({ type: types.RESULT, payload }),
        error: (error: any) => ({ type: types.ERROR, payload: error }),
      };

      Object.assign(originalMethod, { ...types, ...actions });

      const sagaLoop = function* () {
        while (true) {
          const { payload } = yield take(types.REQUEST);
          try {
            yield call(boundMethod, payload);
          } catch (error: any) {
            yield put(actions.error(error));
          }
        }
      };

      return fork(sagaLoop);
    });
  }

  private xFetch = async (
    url: string,
    method: HTTP_METHOD = HTTP_METHOD.GET,
    body?: any
  ): Promise<any> => {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body:
        body && method !== HTTP_METHOD.GET ? JSON.stringify(body) : undefined,
    });

    if (res.status === StatusCodes.NO_CONTENT) return null;

    const result = await res.json();
    if (!res.ok) throw result;
    return result;
  };

  public *xRead(uri: string, data: any = {}, method = HTTP_METHOD.GET) {
    return yield* this.actionRequest(uri, method, ActionType.GET, data);
  }

  public *xSave(uri: string, data: any = {}) {
    const method = data.id ? HTTP_METHOD.PUT : HTTP_METHOD.POST;
    return yield* this.actionRequest(uri, method, ActionType.ADD, data);
  }

  public *xDelete(uri: string, data: any = {}) {
    const deletedId = uri.split("/").pop();
    return yield* this.actionRequest(
      uri,
      HTTP_METHOD.DELETE,
      ActionType.DELETE,
      data,
      deletedId
    );
  }

  private *actionRequest(
    url: string,
    method: HTTP_METHOD,
    type: ActionType,
    data: any,
    deletedId?: number | string
  ) {
    try {
      const sdata = yield call(this.xFetch, url, method, data);
      return yield* this.normalizedAction(sdata.data, type, deletedId);
    } catch (error) {
      yield put({ type: "ENTITY_ERROR", payload: error });
      return null;
    }
  }
}
