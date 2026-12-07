import { describe, expect, it } from "vitest";
import {
  PINCEL_DAB_ALPHA,
  PINCEL_MIN_STRENGTH,
  pincelDabs,
  speedStrength,
} from "./pincel";

const line = (length: number) => [
  { x: 0, y: 0 },
  { x: length, y: 0 },
];

describe("pointer speed strength", () => {
  it("lays down more effect the slower the pointer moves", () => {
    const slow = speedStrength(1, 50);
    const medium = speedStrength(1, 5);
    const fast = speedStrength(10, 1);
    expect(slow).toBeGreaterThan(medium);
    expect(medium).toBeGreaterThan(fast);
  });

  it("stays within the floor and full strength", () => {
    expect(speedStrength(0, 10)).toBe(1);
    expect(speedStrength(1000, 1)).toBe(PINCEL_MIN_STRENGTH);
    expect(speedStrength(1, 0)).toBe(PINCEL_MIN_STRENGTH);
    expect(speedStrength(0.01, 1000)).toBeLessThanOrEqual(1);
  });
});

describe("pincel dabs", () => {
  it("paints one dab for a click without a drag", () => {
    const dabs = pincelDabs([{ x: 4, y: 7 }], [1], 20);
    expect(dabs).toHaveLength(1);
    expect(dabs[0]).toMatchObject({ x: 4, y: 7 });
    expect(dabs[0]?.alpha).toBeCloseTo(PINCEL_DAB_ALPHA);
  });

  it("tapers the start and the end and keeps the middle strong", () => {
    const dabs = pincelDabs(line(200), [1, 1], 20);
    expect(dabs.length).toBeGreaterThan(4);
    const middle = dabs[Math.floor(dabs.length / 2)];
    const first = dabs[0];
    const last = dabs.at(-1);
    if (!middle || !first || !last) throw new Error("missing dab");
    expect(middle.alpha).toBeCloseTo(PINCEL_DAB_ALPHA);
    expect(first.alpha).toBeLessThan(middle.alpha / 2);
    expect(last.alpha).toBeLessThan(middle.alpha / 2);
  });

  it("makes a slower stroke stronger than a faster one at the same spot", () => {
    const slow = pincelDabs(line(200), [0.9, 0.9], 20);
    const fast = pincelDabs(line(200), [0.2, 0.2], 20);
    const slowMiddle = slow[Math.floor(slow.length / 2)];
    const fastMiddle = fast[Math.floor(fast.length / 2)];
    if (!slowMiddle || !fastMiddle) throw new Error("missing dab");
    expect(slowMiddle.alpha).toBeGreaterThan(fastMiddle.alpha * 2);
  });

  it("stays inside the stroke's bounding box", () => {
    for (const dab of pincelDabs(line(120), [1, 1], 16)) {
      expect(dab.x).toBeGreaterThan(0);
      expect(dab.x).toBeLessThan(120);
      expect(dab.y).toBe(0);
    }
  });

  it("is deterministic for the same stroke", () => {
    const points = [
      { x: 3, y: 9 },
      { x: 47, y: 61 },
      { x: 90, y: 12 },
    ];
    expect(pincelDabs(points, [1, 0.4, 0.7], 24)).toEqual(
      pincelDabs(points, [1, 0.4, 0.7], 24),
    );
  });

  it("still paints a very short stroke", () => {
    const dabs = pincelDabs(
      [
        { x: 0, y: 0 },
        { x: 2, y: 0 },
      ],
      [1, 1],
      20,
    );
    expect(dabs).toHaveLength(1);
    expect(dabs[0]?.alpha).toBeGreaterThan(0);
  });
});
