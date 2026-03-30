import "reflect-metadata";
import { fork, take, call, put } from "redux-saga/effects";

const toActionPrefix = (key: string) =>
  key.replace(/([A-Z])/g, "_$1").toUpperCase();

const SAGA_ACTIONS_KEY = "saga:actions";

export function action() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ): any {
    const prefix = toActionPrefix(propertyKey);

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

    const originalMethod: (...args: any[]) => Generator = descriptor.value;

    function* sagaLoop() {
      while (true) {
        const { payload } = yield take(types.PENDING);
        try {
          const result = yield call(originalMethod.bind(target), payload);
          yield put(actions.fulfilled(result));
        } catch (error: any) {
          yield put(actions.rejected(error));
        }
      }
    }

    const bundle = { ...types, ...actions };

    target[propertyKey] = Object.assign(target[propertyKey] ?? {}, bundle);

    Object.assign(sagaLoop, bundle);

    const existing: string[] =
      Reflect.getMetadata(SAGA_ACTIONS_KEY, target) ?? [];
    Reflect.defineMetadata(
      SAGA_ACTIONS_KEY,
      [...existing, propertyKey],
      target
    );

    descriptor.value = sagaLoop;
    return descriptor;
  };
}

export function sagaClass(constructor: Function): void {
  const keys: string[] =
    Reflect.getMetadata(SAGA_ACTIONS_KEY, constructor) ?? [];

  (constructor as any).sagas = keys.map((key) =>
    fork((constructor as any)[key])
  );
}
