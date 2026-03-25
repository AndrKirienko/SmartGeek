import { StatusCodes } from "http-status-codes";

export async function xFetch(url: string, options: any = {}): Promise<any> {
  const { method = "GET", body, headers = {} } = options;

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const result = await res.json();

  if (!res.ok) {
    throw result;
  }

  if (res.status === StatusCodes.NO_CONTENT) return null;

  return result;
}

export function xRead(url: string) {
  return xFetch(url);
}

export function xSave(url: string, body: any) {
  return xFetch(url, {
    method: body.id ? "PUT" : "POST",
    body,
  });
}

export function xDelete(url: string) {
  return xFetch(url, { method: "DELETE" });
}
