export const themeIds = ["pokemon", "marvel", "demon-slayer", "ghibli", "harry-potter"] as const;
export const resultTypes = ["spark", "anchor", "brain", "wild"] as const;

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isThemeId(value: unknown): value is (typeof themeIds)[number] {
  return typeof value === "string" && themeIds.includes(value as (typeof themeIds)[number]);
}

export function isResultType(value: unknown): value is (typeof resultTypes)[number] {
  return typeof value === "string" && resultTypes.includes(value as (typeof resultTypes)[number]);
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && uuidPattern.test(value);
}

export function cleanNickname(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const nickname = value.trim().replace(/\s+/g, " ");
  return nickname.length >= 1 && nickname.length <= 12 ? nickname : null;
}

export function isResultIndex(value: unknown): value is number {
  return Number.isInteger(value) && Number(value) >= 0 && Number(value) <= 1;
}
