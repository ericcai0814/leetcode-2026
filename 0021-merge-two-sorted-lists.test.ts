import { describe, expect, it } from "vitest";
import {
  arrayToList,
  listToArray,
  mergeTwoLists,
} from "./0021-merge-two-sorted-lists";

describe("0021 merge-two-sorted-lists", () => {
  it("合併兩個非空 list（題目範例）", () => {
    const merged = mergeTwoLists(
      arrayToList([1, 2, 4]),
      arrayToList([1, 3, 4]),
    );
    expect(listToArray(merged)).toEqual([1, 1, 2, 3, 4, 4]);
  });

  it("兩個 list 都空時回傳 null", () => {
    expect(mergeTwoLists(null, null)).toBeNull();
  });

  it("一個空、一個非空 — 直接回傳非空那個", () => {
    const merged = mergeTwoLists(null, arrayToList([1, 2, 3]));
    expect(listToArray(merged)).toEqual([1, 2, 3]);
  });

  it("處理長度不對等的 list", () => {
    const merged = mergeTwoLists(arrayToList([1]), arrayToList([2, 3, 4, 5]));
    expect(listToArray(merged)).toEqual([1, 2, 3, 4, 5]);
  });

  it("處理含相等值的 list", () => {
    const merged = mergeTwoLists(arrayToList([2, 2]), arrayToList([2, 2]));
    expect(listToArray(merged)).toEqual([2, 2, 2, 2]);
  });

  it("處理含負數的 list", () => {
    const merged = mergeTwoLists(
      arrayToList([-5, -1, 0]),
      arrayToList([-3, 2]),
    );
    expect(listToArray(merged)).toEqual([-5, -3, -1, 0, 2]);
  });
});

describe("arrayToList / listToArray helpers", () => {
  it("空陣列轉成 null", () => {
    expect(arrayToList([])).toBeNull();
  });

  it("陣列轉 list 再轉回來保持值順序", () => {
    expect(listToArray(arrayToList([1, 2, 3]))).toEqual([1, 2, 3]);
  });
});
