import { StatusCodes } from "http-status-codes";
import { fork, put, take } from "redux-saga/effects";
import { SAGA_ACTIONS_KEY } from "@utils/constants/metadata";

const toActionPrefix = (className: string, key: string): string =>
  `${key.replace(/([a-z])([A-Z])/g, "$1_$2").toUpperCase()}_${className
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .toUpperCase()}`;

export default class BaseEntity {
  public getSagas() {
    const allEntries: Array<{ className: string; methodName: string }> =
      Reflect.getMetadata(SAGA_ACTIONS_KEY, BaseEntity) ?? [];

    const keys = allEntries
      .filter((entry) => entry.className === this.constructor.name)
      .map((entry) => entry.methodName);

    return keys.map((key) => {
      const originalMethod = (this as any)[key];
      const prefix = toActionPrefix(this.constructor.name, key);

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

      const sagaLoop = function* (instance: any) {
        while (true) {
          const { payload } = yield take(types.REQUEST);

          try {
            const gen = originalMethod.call(instance, payload);

            let next = gen.next();
            let result: unknown;

            while (!next.done) {
              result = yield next.value;
              next = gen.next(result);
            }

            yield put(actions.result(result));
          } catch (error: unknown) {
            yield put(actions.error(error));
          }
        }
      };

      return fork(sagaLoop, this);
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
