import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { createPageHead } from "../src/lib/seo";

const canonicalOf = (path: string) =>
  createPageHead({ path, title: "t", description: "d" }).links[0].href;

describe("page addresses", () => {
  it.each(["/", "/work", "/work/", "/about", "/contact"])(
    "gives %s a canonical that ends with one slash",
    (path) => {
      expect(canonicalOf(path)).toMatch(/[^/]\/$/);
    },
  );

  it("lists only final addresses in the sitemap", () => {
    const source = readFileSync(join(__dirname, "../scripts/generate-sitemap.ts"), "utf8");
    const paths = [...source.matchAll(/loc: "([^"]+)"/g)].map((m) => m[1]);
    expect(paths.length).toBeGreaterThan(0);
    for (const path of paths) expect(path.endsWith("/")).toBe(true);
  });
});
