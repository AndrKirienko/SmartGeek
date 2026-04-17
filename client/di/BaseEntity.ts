import { StatusCodes } from "http-status-codes";
import { fork, put, take } from "redux-saga/effects";
import { SAGA_ACTIONS_KEY } from "@utils/constants/metadata";
import BaseClientContext from "./BaseClientContext";
import { IEntityContainer } from "../store/entities";
import { clientContainer } from "./ClientContainer";
import { normalize, schema } from "normalizr";

const toActionPrefix = (className: string, key: string): string =>
  `${key.replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase()}_${className
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .toUpperCase()}`;

export default class BaseEntity extends BaseClientContext {
  private _schema: schema.Entity;

  constructor(cradle: IEntityContainer) {
    super(cradle);
  }

  protected initSchema(key, definition?, options?): void {
    this._schema = new schema.Entity(key as string, definition, options);
  }

  protected normalizeData(data: any[]): { entities; result } {
    return normalize(data, [this._schema]);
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
            yield put(actions.result(yield* boundMethod(payload)));
          } catch (error: any) {
            yield put(actions.error(error));
          }
        }
      };

      return fork(sagaLoop);
    });
  }

  private xFetch = async (url: string, options: any = {}): Promise<any> => {
    const { method = "GET", body, headers = {} } = options;

    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const result = await res.json();
    if (res.status === StatusCodes.NO_CONTENT) return null;
    if (!res.ok) throw result;
    return result;
  };

  protected xRead = (url: string) => {
    return this.xFetch(url);
  };

  protected xSave = (url: string, body: any) => {
    return this.xFetch(url, {
      method: body.id ? "PUT" : "POST",
      body,
    });
  };

  protected xDelete = (url: string) => {
    return this.xFetch(url, { method: "DELETE" });
  };
}
