import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import fa from "@/i18n/dictionaries/fa";

/** Describes the structure of a value: object keys and array lengths, not the text. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, child]) => [key, shape(child)]),
    );
  }
  return typeof value;
}

/** Every string in a value, with the path it was found at. */
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    strings(child, path ? `${path}.${key}` : key),
  );
}

describe("dictionaries", () => {
  it("Persian has exactly the same keys and list lengths as English", () => {
    expect(shape(fa)).toEqual(shape(en));
  });

  it.each([
    ["en", en],
    ["fa", fa],
  ])("%s has no accidentally empty text", (_locale, dictionary) => {
    // `summary` and `change` are optional and intentionally empty for some entries.
    const empty = strings(dictionary)
      .filter(([path, text]) => text.trim() === "" && !/(summary|change|highlight|period)$/.test(path))
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it("Persian copy is written in Persian, not left in English", () => {
    const untranslated = strings(fa.about)
      .concat(strings(fa.experience), strings(fa.projects))
      // Job titles and company names are intentionally kept in English.
      .filter(([path]) => !/\.(role|company)$/.test(path))
      .filter(([, text]) => text !== "" && !/[؀-ۿ]/.test(text))
      .map(([path]) => path);
    expect(untranslated).toEqual([]);
  });
});
