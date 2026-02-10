import type { IServerContainer } from "@server/di/container";

export default class BaseContext {
  protected di: IServerContainer;

  constructor(opts: IServerContainer) {
    this.di = opts;
  }
}
