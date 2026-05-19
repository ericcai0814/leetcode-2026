// https://leetcode.com/problems/two-sum/
// O(n) time, O(n) space — one-pass hash map.
// Trade-off: storing seen values uses O(n) extra space but trades against
// the O(n²) nested-loop or O(n log n) sort+two-pointer alternatives that
// would also lose the original indices.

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
