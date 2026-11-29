var sortList = function(head) {
    if (!head || !head.next) return head;

    let slow = head, fast = head.next;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    const mid = slow.next;
    slow.next = null;

    const left = sortList(head);
    const right = sortList(mid);

    const dummy = new ListNode(0);
    let curr = dummy;
    let l = left, r = right;
    while (l && r) {
        if (l.val <= r.val) {
            curr.next = l;
            l = l.next;
        } else {
            curr.next = r;
            r = r.next;
        }
        curr = curr.next;
    }
    curr.next = l || r;
    return dummy.next;
};
