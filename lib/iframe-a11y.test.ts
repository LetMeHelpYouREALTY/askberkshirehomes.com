import { describe, expect, it } from "vitest";
import { titleForIframeSrc } from "./iframe-a11y";

describe("titleForIframeSrc", () => {
  it("labels Calendly embeds", () => {
    expect(
      titleForIframeSrc("https://calendly.com/drjanduffy/30min"),
    ).toContain("Schedule");
  });

  it("labels Google Maps embeds", () => {
    expect(titleForIframeSrc("https://maps.google.com/maps?q=Las+Vegas")).toBe(
      "Office location map",
    );
  });
});
