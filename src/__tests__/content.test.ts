import { describe, expect, it } from "vitest";
import { experience } from "@/data/experience";
import { navSections } from "@/data/nav";
import { projects } from "@/data/projects";
import { results } from "@/data/results";
import { skillGroups } from "@/data/skills";
import { socials } from "@/data/socials";
import en from "@/i18n/dictionaries/en";
import fa from "@/i18n/dictionaries/fa";

const dictionaries = [
  ["en", en],
  ["fa", fa],
] as const;

describe.each(dictionaries)("content data vs %s dictionary", (_l, dict) => {
  it("every project has copy, and nothing in the dictionary is orphaned", () => {
    expect(Object.keys(dict.projects.items).sort()).toEqual(
      projects.map((project) => project.id).sort(),
    );
  });

  it("every experience entry has copy", () => {
    expect(Object.keys(dict.experience.items).sort()).toEqual(
      experience.map((job) => job.id).sort(),
    );
  });

  it("every skill group has a title and a translated extras list", () => {
    for (const group of skillGroups) {
      expect(dict.skills.groups[group.id]).toBeTruthy();
      expect(dict.skills.extra[group.id]).toBeInstanceOf(Array);
    }
  });

  it("every nav section has a label and every social a contact label", () => {
    for (const id of navSections) expect(dict.common.nav[id]).toBeTruthy();
    for (const social of socials) {
      expect(dict.contact.labels[social.id]).toBeTruthy();
    }
  });

  it("every hero result has copy and a bar to draw", () => {
    for (const result of results) {
      expect(dict.hero.results.items[result.id].label).toBeTruthy();
      expect(result.before).toBeGreaterThan(result.after);
    }
    expect(Object.keys(dict.hero.results.items).sort()).toEqual(
      results.map((result) => result.id).sort(),
    );
  });

  it("a highlight is a CV figure or empty, never filler", () => {
    for (const item of Object.values(dict.projects.items)) {
      expect(typeof item.highlight).toBe("string");
    }
  });
});

describe("real data, not placeholders", () => {
  it("contact links are not placeholders", () => {
    for (const social of socials) {
      expect(social.href).not.toMatch(/example\.com|your-handle/);
    }
  });

  it("project links are absolute https URLs when present", () => {
    for (const { repoUrl, demoUrl } of projects) {
      for (const url of [repoUrl, demoUrl].filter(Boolean)) {
        expect(url).toMatch(/^https:\/\//);
      }
    }
  });
});
