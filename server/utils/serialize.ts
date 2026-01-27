export function serializeDates<T extends Record<string, unknown>>(
  data: T | T[]
): T | T[] {
  if (Array.isArray(data)) {
    return data.map((item) => serializeDates(item)) as T[];
  }

  const result: Record<string, unknown> = {};

  for (const key in data) {
    const value = data[key];

    if (value instanceof Date) {
      result[key] = value.toISOString();
    } else {
      result[key] = value;
    }
  }

  return result as T;
}
