import type { IClientContainer } from "@/client/di/ClientContainer";

export default class BaseClientContext {
  protected di: IClientContainer;

  constructor(cradle: IClientContainer) {
    this.di = cradle;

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
