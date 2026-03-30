import "reflect-metadata";
import { fork, take, call, put } from "redux-saga/effects";

function toActionPrefix(camelCase: string): string {
  return camelCase
    .replace(/([A-Z])/g, "_$1")
    .toUpperCase()
    .replace(/^_/, "");
}

const SAGA_ACTIONS_KEY = "saga:actions";

export function action() {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ): any {
    const prefix = toActionPrefix(propertyKey);

    const PENDING = `${prefix}_PENDING`;
    const FULFILLED = `${prefix}_FULFILLED`;
    const REJECTED = `${prefix}_REJECTED`;

    const bundle = {
      PENDING,
      FULFILLED,
      REJECTED,
      pending: (payload?) => ({ type: PENDING, payload }),
      fulfilled: (payload?) => ({ type: FULFILLED, payload }),
      rejected: (error) => ({ type: REJECTED, payload: error }),
    };

    target[propertyKey] = Object.assign(target[propertyKey] ?? {}, bundle);

    const originalMethod: (...args: any[]) => Generator = descriptor.value;

    function* sagaLoop() {
      while (true) {
        const action: { type: string; payload: any } = yield take(PENDING);

        try {
          const result = yield call(
            originalMethod.bind(target),
            action.payload
          );
          yield put(bundle.fulfilled(result));
        } catch (error: any) {
          yield put(bundle.rejected(error));
        }
      }
    }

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
