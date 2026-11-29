import { describe, expect, it } from "vitest";
import { beforeSend } from "./analytics";

describe("beforeSend", () => {
  it("keeps only the origin and path of a page view", () => {
    expect(
      beforeSend({
        type: "pageview",
        url: "https://example.com/blur-face-in-photo/?u=https://x.test/a.png#frag",
      }),
    ).toEqual({
      type: "pageview",
      url: "https://example.com/blur-face-in-photo/",
    });
  });

  it("drops custom events", () => {
    expect(
      beforeSend({ type: "event", url: "https://example.com/" }),
    ).toBeNull();
  });
});
