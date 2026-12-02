var copyRandomList = function(head) {
    if (!head) return null;
    const map = new Map();
    let cur = head;
    while (cur) {
        map.set(cur, new _Node(cur.val));
        cur = cur.next;
    }
    cur = head;
    while (cur) {
        const copy = map.get(cur);
        copy.next = cur.next ? map.get(cur.next) : null;
        copy.random = cur.random ? map.get(cur.random) : null;
        cur = cur.next;
    }
    return map.get(head);
};
