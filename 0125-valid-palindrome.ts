// https://leetcode.com/problems/valid-palindrome/
// Grind 75 Week 1 #5
//
// 題目：給定字串 s，只考慮字母與數字（忽略大小寫），判斷過濾後是否為回文。
// 約束：1 <= s.length <= 2 * 10^5；s 含 ASCII 可見字元與空白。
//
// 思考方向（自己選一個寫，寫完寫進註解你的取捨）：
//   - two pointers in-place：O(n) time, O(1) space
//   - filter + reverse 比對：O(n) time, O(n) space，code 短但耗額外記憶體
//
// 寫完補上：時間 / 空間複雜度 + 為什麼選這個 approach。

const ALNUM = /[a-z0-9]/i
const isAlnum = (c: string | undefined): boolean => {
  return c !== undefined && ALNUM.test(c)
}

// Approach A：two pointers in-place
//   - 不 preprocess，迴圈內邊走邊跳過非字母數字
//   - 比較時各自 toLowerCase()，避免一次 O(n) 字串複製
//   - Time: O(n)、Space: O(1)
export function isPalindrome(s: string): boolean {
  let left = 0
  let right = s.length - 1

  while (left < right) {
    // 1. 從左邊跳過非字母數字
    //    hint：內層 while，條件含 left < right，避免衝過右邊
    //    while (___ && !isAlnum(s[left])) left++
    while (left < right && !isAlnum(s[left])) left ++

    // 2. 從右邊跳過非字母數字（對稱）
    while (left < right && !isAlnum(s[right])) right --

    // 3. 比較 s[left].toLowerCase() === s[right].toLowerCase()
    //    不相等就 return false
    if (s[left]?.toLowerCase() !== s[right]?.toLowerCase()) {
      return false
    }

    // 4. left++, right--（這一輪比較完了，往中間夾）
    left ++
    right --
  }

  // 走完整個 loop 都沒 mismatch ⇒ 是回文
  return true
}
