export interface Action {
  type: string;
  payload?: any;
}

export function action(type: string, payload = {}): Action {
  return { type, payload };
}

//-------MENTORS-------
export const MENTORS_READ_PENDING = "MENTORS_READ_PENDING";
export const MENTORS_READ_FULFILLED = "MENTORS_READ_FULFILLED";
export const MENTORS_READ_REJECTED = "MENTORS_READ_REJECTED";

export const actionReadMentorsPending = (payload?: any) =>
  action(MENTORS_READ_PENDING, payload);
export const actionReadMentorsFulfilled = (data: any[]) =>
  action(MENTORS_READ_FULFILLED, data);
export const actionReadMentorsRejected = (error: string) =>
  action(MENTORS_READ_REJECTED, error);
