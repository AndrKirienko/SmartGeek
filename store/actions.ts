export interface Action {
  type: string;
  payload?: any;
}

export function action(type: string, payload = {}): Action {
  return { type, payload };
}

//-------MENTORS-------
export const MENTORS_READ_REQUESTED = "MENTORS_READ_REQUEST";
export const MENTORS_READ_SUCCESS = "MENTORS_READ_SUCCESS";
export const MENTORS_READ_FAILURE = "MENTORS_READ_FAILURE";

export const actionReadMentorsRequested = (payload?: any) =>
  action(MENTORS_READ_REQUESTED, payload);
export const actionReadMentorsSuccess = (data: any[]) =>
  action(MENTORS_READ_SUCCESS, data);
export const actionReadMentorsFailure = (error: string) =>
  action(MENTORS_READ_FAILURE, error);
