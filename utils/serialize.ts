import { Model } from "sequelize";

export function serializeDates<T>(data: T): T {
  if (data instanceof Date) {
    return data.toISOString() as unknown as T;
  }

  if (data instanceof Model) {
    return serializeDates(data.get({ plain: true }));
  }

  if (Array.isArray(data)) {
    return data.map((item) => serializeDates(item)) as unknown as T;
  }

  if (data !== null && typeof data === "object") {
    const result: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(data)) {
      result[key] = serializeDates(value);
    }

    return result as T;
  }

  return data;
}
