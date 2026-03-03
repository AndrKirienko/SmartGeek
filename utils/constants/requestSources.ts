export const REQUEST_SOURCES = {
  BODY: "body",
  QUERY: "query",
} as const;

export type RequestSource =
  (typeof REQUEST_SOURCES)[keyof typeof REQUEST_SOURCES];
