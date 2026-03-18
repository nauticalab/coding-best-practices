import {
  categories,
  getCategoryBySlug,
  getAllSlugs,
} from "@/lib/practices";

describe("practices data", () => {
  it("exports a non-empty list of categories", () => {
    expect(categories.length).toBeGreaterThan(0);
  });

  // Guards against incomplete data entries in practices.ts — ensures every
  // Category object has all fields (slug, title, icon, description, color,
  // and a non-empty principles array) that the UI components depend on at
  // runtime, so a missing field won't silently cause a broken page.
  it("every category has required fields", () => {
    for (const cat of categories) {
      expect(cat.slug).toBeTruthy();
      expect(cat.title).toBeTruthy();
      expect(cat.icon).toBeTruthy();
      expect(cat.description).toBeTruthy();
      expect(cat.color).toBeTruthy();
      expect(Array.isArray(cat.principles)).toBe(true);
      expect(cat.principles.length).toBeGreaterThan(0);
    }
  });

  it("every principle has a title and description", () => {
    for (const cat of categories) {
      for (const p of cat.principles) {
        expect(p.title).toBeTruthy();
        expect(p.description).toBeTruthy();
      }
    }
  });

  it("getCategoryBySlug returns the correct category", () => {
    const cat = getCategoryBySlug("clean-code");
    expect(cat).toBeDefined();
    expect(cat?.title).toBe("Clean Code");
  });

  it("getCategoryBySlug returns undefined for unknown slug", () => {
    expect(getCategoryBySlug("does-not-exist")).toBeUndefined();
  });

  it("getAllSlugs returns a slug for every category", () => {
    const slugs = getAllSlugs();
    expect(slugs.length).toBe(categories.length);
    slugs.forEach((slug) => expect(typeof slug).toBe("string"));
  });

  it("all category slugs are unique", () => {
    const slugs = getAllSlugs();
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });
});
