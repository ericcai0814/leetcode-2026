// https://leetcode.com/problems/two-sum/
// O(n) time, O(n) space — 一次遍歷的 hash map。
// Trade-off：額外 O(n) 空間記錄已看過的值，但換掉 O(n²) 巢狀迴圈或
// O(n log n) sort + two-pointer（後者還會失去原始索引）。

export function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i]!;
    const complement = target - current;
    const complementIndex = seen.get(complement);

    if (complementIndex !== undefined) {
      return [complementIndex, i];
    }

    seen.set(current, i);
  }

  throw new Error("no two-sum pair found");
}
