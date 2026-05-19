// https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
// O(n) time, O(1) space — 一次遍歷搭配「目前看過最低買價」追蹤。
// Trade-off：
// - greedy 比 DP 簡單且常數空間，因為只需追蹤「至今最佳買點」這一個狀態
// - 不需要回頭看歷史，因為任何賣點 i 對應的最佳買點一定是 [0..i] 的最小值

export function maxProfit(prices: number[]): number {
  let minPriceSoFar = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minPriceSoFar) {
      // 找到更便宜的買點 — 更新基準。
      minPriceSoFar = price;
    } else {
      // 嘗試在這天賣出 — 看獲利能否超越歷史最高。
      const profit = price - minPriceSoFar;
      if (profit > bestProfit) bestProfit = profit;
    }
  }

  return bestProfit;
}
