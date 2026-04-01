import { StatusCodes } from "http-status-codes";
import { call, fork, put, take } from "redux-saga/effects";

export default class BaseEntity {
  private static readonly SAGA_ACTIONS_KEY: string = "saga:actions";
  private static toActionPrefix = (key: string) =>
    key.replace(/([A-Z])/g, "_$1").toUpperCase();

  private *runGenerator(
    method: (payload: unknown) => Generator,
    payload: unknown
  ): Generator<unknown, unknown, unknown> {
    const gen = method(payload);

    let next = gen.next();
    let result: unknown;

    while (!next.done) {
      result = yield next.value;
      next = gen.next(result);
    }

    return next.value !== undefined ? next.value : result;
  }

  getSagas() {
    const keys: string[] =
      Reflect.getMetadata(BaseEntity.SAGA_ACTIONS_KEY, this) ?? [];

    return keys.map((key) => {
      const originalMethod = (this as any)[key];
      const prefix = BaseEntity.toActionPrefix(key);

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

      const sagaLoop = function* (instance: any) {
        while (true) {
          const { payload } = yield take(types.PENDING);

          try {
            const result: unknown = yield* instance.runGenerator(
              originalMethod.bind(instance),
              payload
            );

            yield put(actions.fulfilled(result));
          } catch (error: unknown) {
            yield put(actions.rejected(error));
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
