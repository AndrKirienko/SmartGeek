import { StatusCodes } from "http-status-codes";

export default class BaseEntity {
  private static xFetch = async (
    url: string,
    options: any = {}
  ): Promise<any> => {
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
    if (res.status === StatusCodes.NO_CONTENT) return null;
    if (!res.ok) throw result;
    return result;
  };

  protected static xRead = (url: string) => {
    return this.xFetch(url);
  };

  protected static xSave = (url: string, body: any) => {
    return this.xFetch(url, {
      method: body.id ? "PUT" : "POST",
      body,
    });
  };

  protected static xDelete = (url: string) => {
    return this.xFetch(url, { method: "DELETE" });
  };
}
