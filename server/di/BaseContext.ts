import type { ICradle } from "@server/di/container";

export default class BaseContext {
  protected di: ICradle;

  constructor(opts: ICradle) {
    this.di = opts;
  }
}
