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
  public actions: Record<string, string>;

  constructor(cradle: IEntityContainer) {
    super(cradle);
    this.actions = {};
  }

  protected initSchema(
    key: string | symbol,
    definition?: Schema,
    options?: schema.EntityOptions
  ): void {
    this._entityName = key;
    this._schema = new schema.Entity(key as string, definition, options);
  }

  public normalizeEntities(raw: unknown) {
		// return normalize(raw, [this._schema]).entities;
    if (!raw) return {};
    const data = Array.isArray(raw) ? raw : [raw];
    const normalized = normalize(data, [this._schema]).entities;
    return JSON.parse(JSON.stringify(normalized));
  }

  private normalizedAction(
    responseData: any,
    type: ActionType,
    requestData: any
  ) {
    if (type === ActionType.DELETE) {
      const idToDelete = requestData?.id || responseData?.id;

      if (!idToDelete) {
        console.warn("BaseEntity: Could not find ID for deletion");
      }

      return {
        type: DELETE_ENTITIES,
        payload: {
          [this._entityName as string]: { [idToDelete]: true },
        },
      };
    }

    return {
      type: ADD_ENTITIES,
      payload: this.normalizeEntities(responseData),
    };
  }

  public static getSagas() {
    const entries = Reflect.getMetadata(SAGA_ACTIONS_KEY, BaseEntity);

    return entries.map(({ className, methodName }) => {
      const instance = clientContainer.resolve(
        className as keyof IEntityContainer
      );
      const originalMethod = (instance as any)[methodName];
      const boundMethod = originalMethod.bind(instance);
      const actionName = toActionPrefix(className, methodName);
      (instance as any).actions[methodName] = actionName;

      const sagaLoop = function* () {
        while (true) {
          const { payload } = yield take(actionName);
          yield call(boundMethod, payload);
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

  public xRead = (uri: string, data: any = {}, method = HTTP_METHOD.GET) => {
    return this.actionRequest(uri, method, ActionType.GET, data);
  };

  public xSave(uri: string, data: any = {}) {
    const method = data.id ? HTTP_METHOD.PUT : HTTP_METHOD.POST;
    return this.actionRequest(uri, method, ActionType.ADD, data);
  }

  public xDelete(uri: string, data: any = {}) {
    return this.actionRequest(uri, HTTP_METHOD.DELETE, ActionType.DELETE, data);
  }

  private *actionRequest(
    url: string,
    method: HTTP_METHOD,
    type: ActionType,
    data: any
  ) {
    try {
      const sdata = yield call(this.xFetch, url, method, data);
      yield put(this.normalizedAction(sdata.data, type, data));
      return sdata;
    } catch (error) {
      yield put({ type: "ENTITY_ERROR", payload: error });
      return null;
    }
  }
}
