// https://leetcode.com/problems/valid-parentheses/
// O(n) time, O(n) space — 一次遍歷搭配 stack 配對。
// Trade-off：stack 是唯一能處理任意嵌套深度、且維持「最近開啟的括號必須
// 下一個被閉合」這條 invariant 的 O(1) per step 結構。

const CLOSE_TO_OPEN: Record<string, string> = {
  ")": "(",
  "]": "[",
  "}": "{",
};

export function isValid(s: string): boolean {
  const stack: string[] = [];

  for (const ch of s) {
    const expectedOpener = CLOSE_TO_OPEN[ch];
    if (expectedOpener !== undefined) {
      // 閉括號：必須跟 stack 頂端最近的開括號配對。
      if (stack.pop() !== expectedOpener) return false;
    } else {
      // 開括號：push 進 stack 等之後的閉括號來配對。
      stack.push(ch);
    }
  }

  return stack.length === 0;
}
