import { describe, expect, it } from "vitest";
import { isPalindrome } from "./0125-valid-palindrome";

describe("0125 valid-palindrome", () => {
  it("經典範例：忽略標點與大小寫後為回文", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  it("非回文範例", () => {
    expect(isPalindrome("race a car")).toBe(false);
  });

  it("只含非字母數字字元，過濾後為空，視為回文", () => {
    expect(isPalindrome(" .,")).toBe(true);
  });

  it("單一字元為回文", () => {
    expect(isPalindrome("a")).toBe(true);
  });

  it("大小寫不同但本質回文", () => {
    expect(isPalindrome("Aa")).toBe(true);
  });

  it("含數字的回文", () => {
    expect(isPalindrome("0P")).toBe(false);
  });
});
