import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEMO_SLUG, demoPage, demoSettings } from "@/lib/seed/content";
import { DEMO_ASSETS } from "@/lib/seed/demo";
import { collectMediaIds, validatePageData } from "@/lib/serialization/page-data";

describe("semilla de Bingos Especiales", () => {
  it("usa bloques válidos y empaqueta todas las imágenes referenciadas", () => {
    const media = Object.fromEntries(DEMO_ASSETS.map(([id, filename, alt]) => {
      expect(existsSync(`public/seed/${filename}`), filename).toBe(true);
      return [id, { mediaId: id, url: `/seed/${filename}`, alt }];
    }));
    const data = demoPage(media);
    const settings = demoSettings(media);

    expect(data.content).toHaveLength(13);
    expect(validatePageData(data)).toEqual([]);
    expect(collectMediaIds([data, settings])).toEqual(Object.keys(media).sort());
    expect(settings.site.homeSlug).toBe(DEMO_SLUG);
  });
});
