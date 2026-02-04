type FetchOptions<TBody = any> = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: TBody;
  headers?: Record<string, string>;
};

type FetchResult<T> = {
  data?: T;
  error?: string;
};

export async function xFetch<TResponse = any, TBody = any>(
  url: string,
  options: FetchOptions<TBody> = {}
): Promise<FetchResult<TResponse>> {
  const { method = "GET", body, headers = {} } = options;

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      const text = await res.text();
      return { error: text || `HTTP error! status: ${res.status}` };
    }

    if (res.status === 204) return { data: null as unknown as TResponse };

    const json = await res.json();
    return { data: json };
  } catch (err: any) {
    return { error: err.message || "Unknown error" };
  }
}


export function xGet<T>(url: string) {
  return xFetch<T>(url, {
    method: "GET",
  });
}

export function xAdd<TResponse, TBody>(url: string, body: TBody) {
  return xFetch<TResponse, TBody>(url, {
    method: "POST",
    body,
  });
}

export function xUpdate<TResponse, TBody>(url: string, body: TBody) {
  return xFetch<TResponse, TBody>(url, {
    method: "PUT",
    body,
  });
}

export function xDelete<T>(url: string) {
  return xFetch<T>(url, {
    method: "DELETE",
  });
}

