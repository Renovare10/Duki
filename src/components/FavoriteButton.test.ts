import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FavoriteButton } from "./FavoriteButton";

const html = (favorite: boolean, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(createElement(FavoriteButton, { title: "The Cat", favorite, onToggle: () => {}, ...extra }));

describe("favorite heart", () => {
  it("off: outline heart, not pressed, says how to add", () => {
    const h = html(false);
    expect(h).toContain('aria-pressed="false"');
    expect(h).toContain('aria-label="Add The Cat to Favorites"');
    expect(h).toContain('fill="none"');
    expect(h).not.toContain("card-heart on");
  });

  it("on: filled heart, pressed, says how to remove", () => {
    const h = html(true);
    expect(h).toContain('aria-pressed="true"');
    expect(h).toContain('aria-label="Remove The Cat from Favorites"');
    expect(h).toContain('fill="currentColor"');
    expect(h).toContain("card-heart on");
  });

  it("is a drawn icon (same 24 grid and 2px stroke as the X), not a text glyph", () => {
    const h = html(false);
    expect(h).toContain('viewBox="0 0 24 24"');
    expect(h).toContain('stroke-width="2"');
    expect(h).not.toMatch(/[♡♥]/);
  });

  it("the reader button carries a label and does not pop until tapped on", () => {
    const h = html(true, { className: "reader-fav", label: true });
    expect(h).toContain("reader-fav on");
    expect(h).toContain("Favorited");
    expect(h).not.toContain(" pop");
    expect(html(false, { className: "reader-fav", label: true })).toContain(">Favorite<");
  });
});
