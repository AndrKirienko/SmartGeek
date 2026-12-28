import type { UnknownAction } from "redux";

export interface Action extends UnknownAction {
  type: string;
  payload?: any;
}

export function action(type: string, payload = {}): Action {
  return { type, payload };
}
