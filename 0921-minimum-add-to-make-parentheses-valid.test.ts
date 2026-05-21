import { describe, expect, it } from "vitest";
import { minAddToMakeValid } from "./0921-minimum-add-to-make-parentheses-valid";

describe("0921 minimum-add-to-make-parentheses-valid", () => {
  it.todo("已平衡字串不需添加", () => {
    expect(minAddToMakeValid("()")).toBe(0);
  });

  it.todo("缺左括號補滿", () => {
    expect(minAddToMakeValid("()))")).toBe(2);
  });

  it.todo("缺右括號補滿", () => {
    expect(minAddToMakeValid("(((")).toBe(3);
  });

  it.todo("缺左右混合", () => {
    expect(minAddToMakeValid("())(")).toBe(2);
  });
});
