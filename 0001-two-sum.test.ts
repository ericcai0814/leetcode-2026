import { describe, expect, it } from "vitest";
import { twoSum } from "./0001-two-sum";

describe("0001 two-sum", () => {
  it("回傳兩數之和的索引（題目範例 1）", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });

  it("處理非相鄰索引（題目範例 2）", () => {
    expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
  });

  it("處理重複值（題目範例 3）", () => {
    expect(twoSum([3, 3], 6)).toEqual([0, 1]);
  });

  it("處理負數", () => {
    expect(twoSum([-3, 4, 3, 90], 0)).toEqual([0, 2]);
  });

  it("回傳最早找到的 complement pair", () => {
    // 加總為 10 的 pair：[0,2] (1+9) 與 [1,3] (4+6)
    // 一次遍歷的 hash map 應回傳第一個完成的 pair。
    expect(twoSum([1, 4, 9, 6], 10)).toEqual([0, 2]);
  });

  it("找不到 pair 時 throw", () => {
    expect(() => twoSum([1, 2, 3], 100)).toThrow("no two-sum pair");
  });
});
