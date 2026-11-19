/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

//node         node     node.      node
//val = 0.     val =1.  val = 2.   val = 3
//next=null    next=0.  next = 1.  next= 2.  null
//l                                         left.   right
//null
class Solution {
  /**
   * @param {ListNode} head
   * @return {ListNode}
   */
  reverseList(head: ListNode | null): ListNode {
    let left = null;
    let right = head;

    while (right !== null) {
      let temp = right.next; // node null
      right.next = left;
      left = right;
      right = temp;
    }
    return left;
  }
}

//key is to have two pointers left(previous) and right(current) and reverse the link between them. Then move left to right and right to next node. Repeat until right is null. Finally return left which is the new head of the reversed linked list.
