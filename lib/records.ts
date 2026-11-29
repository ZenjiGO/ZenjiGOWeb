export type Row = Record<string, unknown>;

export function isRow(value: unknown): value is Row {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

export function field(row: unknown, ...keys: string[]): unknown {
  if (!isRow(row)) return undefined;
  for (const key of keys) {
    const value = row[key];
    if (value != null && value !== "") return value;
  }
  return undefined;
}

export function text(row: unknown, ...keys: string[]): string {
  const value = field(row, ...keys);
  return value == null ? "" : String(value);
}

export function rows(data: unknown, keys: string[]): Row[] {
  if (Array.isArray(data)) return data.filter(isRow);
  if (!isRow(data)) return [];
  for (const key of keys) {
    const value = data[key];
    if (Array.isArray(value)) return value.filter(isRow);
  }
  return [];
}

export function idOf(row: unknown): string {
  return text(row, "id", "_id", "rideId", "ride_id");
}
