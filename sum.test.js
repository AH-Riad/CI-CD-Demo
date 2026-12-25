import { describe, expect, test } from "@jest/globals";
import sum from "./sum.js";

describe("sum", () => {
  test("adds positive numbers", () => {
    expect(sum(2, 2)).toBe(4);
  });

  test("adds negative numbers", () => {
    expect(sum(-5, -5)).toBe(-10);
  });

  test("handles zero", () => {
    expect(sum(0, 7)).toBe(7);
  });

  test("adds decimal numbers", () => {
    expect(sum(1.5, 2.25)).toBe(3.75);
  });
});
