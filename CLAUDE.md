# CLAUDE.md — leetcode-2026

## 語言規範

**Prose（散文）用 zh-TW（Traditional Chinese），識別字與技術術語維持英文。**

| 區塊 | 語言 | 範例 |
|---|---|---|
| 程式碼註解（`//`、`/* */`） | zh-TW | `// 一次遍歷的 hash map：用 Map 紀錄已看過的數字 → 索引` |
| 測試敘述（`describe`、`it` 字串） | zh-TW | `it("回傳兩數之和的索引（題目範例 1）", ...)` |
| 識別字（變數、函式、類別、型別名） | 英文 | `twoSum`、`mergeTwoLists`、`ListNode`、`seen` |
| 技術術語 | 英文 | `hash map`、`stack`、`O(n)`、`in-place`、`greedy`、`two pointers` |
| 錯誤訊息（`throw new Error(...)`） | 英文 | `throw new Error("no two-sum pair found")` — debug 訊息對機器友好 |
| Commit messages | zh-TW Conventional Commits | `feat: add 0020 valid-parentheses` (沿用 `~/.claude/CLAUDE.md` global 規範) |
| README | 維持英文 | 對外 portfolio 面向，跨地區 hiring manager 都讀得懂 |

## 為什麼這樣切

- **prose zh-TW**：目標 hiring manager 主力在台灣（GNTC、Appier、iKala、Crescendo 等），中文註解對本地讀者更直觀
- **識別字英文**：LeetCode 題目簽名本身是英文（`function twoSum(nums, target)`），不可改；用中文識別字會跟題目原始介面脫節
- **技術術語英文**：`hash map` 比「雜湊表」、`stack` 比「堆疊」更快被工程師 parse，業界 lingua franca 不要本地化掉
- **錯誤訊息英文**：throw 出去的訊息要在跨團隊、跨工具鏈、跨 stack trace 場景被機器友好處理，不本地化

## 範例對照

**✅ 正確：**

```ts
// 一次遍歷的 hash map：用 Map 紀錄已看過的數字 → 索引
// O(n) time, O(n) space — 額外空間換掉巢狀迴圈的 O(n²)。
export function twoSum(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();
  // ...
  throw new Error("no two-sum pair found");
}
```

```ts
describe("0001 two-sum", () => {
  it("回傳兩數之和的索引（題目範例 1）", () => {
    expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
  });
});
```

**❌ 錯誤（識別字中文）：**

```ts
function 兩數之和(數列: number[], 目標: number) { ... }
```

**❌ 錯誤（prose 英文）：**

```ts
// One-pass hash map approach
```

**❌ 錯誤（技術術語本地化）：**

```ts
// 一次遍歷的雜湊表：時間複雜度 O(n)
```

## 例外

如未來這個 repo 收到外部 PR 或 issue，回應沿用對方語言。內部產出（自寫 code、自寫測試）一律遵守本規範。
