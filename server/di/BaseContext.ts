import type { IServerContainer } from "@server/di/container";

export default class BaseContext {
  protected di: IServerContainer;

  constructor(opts: IServerContainer) {
    this.di = opts;

    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(this));
    methods.forEach((method) => {
      if (
        method !== "constructor" &&
        typeof (this as any)[method] === "function"
      ) {
        (this as any)[method] = (this as any)[method].bind(this);
      }
    });
  }
}
