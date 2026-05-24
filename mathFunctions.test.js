import { cbrt, max, min } from "./mathFunctions";

describe("cbrt", () => {
  test("returns the cube root of a positive perfect cube", () => {
    expect(cbrt(27)).toBe(3);
  });

  test("returns the cube root of a negative perfect cube", () => {
    expect(cbrt(-8)).toBe(-2);
  });

  test("returns zero for zero", () => {
    expect(cbrt(0)).toBe(0);
  });

  test("returns a fractional cube root", () => {
    expect(cbrt(0.125)).toBe(0.5);
  });

  test("returns an approximate value for a non-perfect cube", () => {
    expect(cbrt(10)).toBeCloseTo(2.15443469);
  });
});

describe("max", () => {
  test("returns the larger positive number", () => {
    expect(max(12, 7)).toBe(12);
  });

  test("returns the larger negative number", () => {
    expect(max(-4, -9)).toBe(-4);
  });

  test("returns zero when zero is larger than a negative number", () => {
    expect(max(0, -3)).toBe(0);
  });

  test("returns either number when both are equal", () => {
    expect(max(5, 5)).toBe(5);
  });

  test("returns the decimal number with the greater value", () => {
    expect(max(2.75, 2.7)).toBe(2.75);
  });
});

describe("min", () => {
  test("returns the smaller positive number", () => {
    expect(min(12, 7)).toBe(7);
  });

  test("returns the smaller negative number", () => {
    expect(min(-4, -9)).toBe(-9);
  });

  test("returns a negative number when compared with zero", () => {
    expect(min(0, -3)).toBe(-3);
  });

  test("returns either number when both are equal", () => {
    expect(min(5, 5)).toBe(5);
  });

  test("returns the decimal number with the lower value", () => {
    expect(min(2.75, 2.7)).toBe(2.7);
  });
});
