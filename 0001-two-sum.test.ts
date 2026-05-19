import { describe, expect, it } from "vitest";
import { twoSum } from "./0001-two-sum";

describe("0001 two-sum", () => {
  it("returns indices for the two numbers summing to target (problem example 1)", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("handles non-adjacent indices (problem example 2)", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("handles duplicate values (problem example 3)", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it("handles negative numbers", () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });

  it("returns earliest complement when multiple pairs are possible", () => {
    // Pairs summing to 10: [0,2] (1+9) and [1,3] (4+6)
    // The one-pass hash map should return the first complete pair found.
    expect(twoSum([1, 4, 9, 6], 10)).toEqual([0, 2]);
  });

  it("throws when no pair exists", () => {
    expect(() => twoSum([1, 2, 3], 100)).toThrow("no two-sum pair");
  });
});
