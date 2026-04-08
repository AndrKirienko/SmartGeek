export interface Action {
  type: string;
  payload?: any;
}

export function action(type: string, payload = {}): Action {
  return { type, payload };
}
