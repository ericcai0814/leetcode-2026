// https://leetcode.com/problems/merge-two-sorted-lists/
// O(n + m) time, O(1) extra space — 用 dummy head 配合 in-place pointer relinking。
// Trade-off：
// - dummy node 省掉「第一次 append 到空 result」的 special-case
// - in-place relinking 不另外配置 node（題目允許，因為兩個輸入 list 的所有權
//   都可重用，merged list 直接重用它們的 node）

export class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null,
): ListNode | null {
  const dummy = new ListNode();
  let tail = dummy;
  let a = list1;
  let b = list2;

  while (a !== null && b !== null) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }

  // 還有剩下節點的那一邊本身已排序好 — 直接接上去。
  tail.next = a ?? b;

  return dummy.next;
}

// 測試用 helper — export 出去讓 test 檔不用重寫 linked list boilerplate。
export function arrayToList(arr: number[]): ListNode | null {
  let head: ListNode | null = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    head = new ListNode(arr[i]!, head);
  }
  return head;
}

export function listToArray(head: ListNode | null): number[] {
  const out: number[] = [];
  let node = head;
  while (node !== null) {
    out.push(node.val);
    node = node.next;
  }
  return out;
}
