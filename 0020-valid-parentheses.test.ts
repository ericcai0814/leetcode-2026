import { describe, expect, it } from "vitest";
import { isValid } from "./0020-valid-parentheses";

describe("0020 valid-parentheses", () => {
  it("單一配對成功時回傳 true", () => {
    expect(isValid("()")).toBe(true);
  });

  it("多種括號類型混合配對成功", () => {
    expect(isValid("()[]{}")).toBe(true);
  });

  it("類型不匹配時回傳 false", () => {
    expect(isValid("(]")).toBe(false);
  });

  it("嵌套配對成功", () => {
    expect(isValid("([{}])")).toBe(true);
  });

  it("閉括號先於開括號出現回傳 false", () => {
    expect(isValid(")(")).toBe(false);
  });

  it("開括號未被閉合回傳 false", () => {
    expect(isValid("(")).toBe(false);
  });

  it("空字串視為有效（vacuously valid）", () => {
    expect(isValid("")).toBe(true);
  });
});
