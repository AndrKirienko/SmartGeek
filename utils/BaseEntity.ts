import { StatusCodes } from "http-status-codes";
import { call, fork, put, take } from "redux-saga/effects";

export default class BaseEntity {
  private static readonly SAGA_ACTIONS_KEY: string = "saga:actions";
  private static toActionPrefix = (key: string) =>
    key.replace(/([A-Z])/g, "_$1").toUpperCase();

  static getSagas() {
    const keys: string[] =
      Reflect.getMetadata(this.SAGA_ACTIONS_KEY, this) ?? [];

    return keys.map((key) => {
      const originalMethod = (this as any)[key];
      const prefix = this.toActionPrefix(key);

      const types = {
        PENDING: `${prefix}_PENDING`,
        FULFILLED: `${prefix}_FULFILLED`,
        REJECTED: `${prefix}_REJECTED`,
      };

      const actions = {
        pending: (payload?: any) => ({ type: types.PENDING, payload }),
        fulfilled: (payload?: any) => ({ type: types.FULFILLED, payload }),
        rejected: (error: any) => ({ type: types.REJECTED, payload: error }),
      };

      Object.assign(originalMethod, { ...types, ...actions });

      const sagaLoop = function* () {
        while (true) {
          const { payload } = yield take(types.PENDING);
          try {
            const result = yield call(originalMethod.bind(this), payload);
            yield put(actions.fulfilled(result));
          } catch (error: any) {
            yield put(actions.rejected(error));
          }
        }
      };

      return fork(sagaLoop.bind(this));
    });
  }

  private static xFetch = async (
    url: string,
    options: any = {}
  ): Promise<any> => {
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

  protected static xRead = (url: string) => {
    return this.xFetch(url);
  };

  protected static xSave = (url: string, body: any) => {
    return this.xFetch(url, {
      method: body.id ? "PUT" : "POST",
      body,
    });
  };

  protected static xDelete = (url: string) => {
    return this.xFetch(url, { method: "DELETE" });
  };
}
