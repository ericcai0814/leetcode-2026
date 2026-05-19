import { describe, expect, it } from "vitest";
import { maxProfit } from "./0121-best-time-to-buy-and-sell-stock";

describe("0121 best-time-to-buy-and-sell-stock", () => {
  it("回傳最大獲利（題目範例 1）", () => {
    // 第 2 天買（價 1），第 5 天賣（價 6）— profit 5
    expect(maxProfit([7, 1, 5, 3, 6, 4])).toBe(5);
  });

  it("單調遞減時無法獲利", () => {
    expect(maxProfit([7, 6, 4, 3, 1])).toBe(0);
  });

  it("單調遞增時回傳整體價差", () => {
    expect(maxProfit([1, 2, 3, 4, 5])).toBe(4);
  });

  it("只有一天時回傳 0（無法買賣）", () => {
    expect(maxProfit([5])).toBe(0);
  });

  it("空陣列回傳 0", () => {
    expect(maxProfit([])).toBe(0);
  });

  it("最佳買點在前半、最佳賣點在後半", () => {
    // 第 1 天買（價 2），第 6 天賣（價 11）— profit 9
    expect(maxProfit([2, 4, 1, 5, 3, 11])).toBe(10);
  });

  it("處理相同價格", () => {
    expect(maxProfit([3, 3, 3, 3])).toBe(0);
  });
});
