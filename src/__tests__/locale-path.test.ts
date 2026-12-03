import { describe, expect, it } from "vitest";
import { hasLocale } from "@/i18n/config";
import { switchLocalePath } from "@/lib/locale-path";

describe("switchLocalePath", () => {
  it("swaps the locale on the home page", () => {
    expect(switchLocalePath("/en", "en", "fa")).toBe("/fa");
  });

  it("keeps the rest of the path", () => {
    expect(switchLocalePath("/en/projects", "en", "fa")).toBe("/fa/projects");
  });

  it("does not treat '/english' as the English locale", () => {
    expect(switchLocalePath("/english", "en", "fa")).toBe("/fa/english");
  });
});

describe("hasLocale", () => {
  it("accepts supported locales only", () => {
    expect(hasLocale("fa")).toBe(true);
    expect(hasLocale("de")).toBe(false);
    expect(hasLocale("")).toBe(false);
  });
});
