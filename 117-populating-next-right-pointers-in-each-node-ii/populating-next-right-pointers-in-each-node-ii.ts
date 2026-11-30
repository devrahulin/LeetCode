function connect(root: _Node | null): _Node | null {
    let curr = root;
    while (curr) {
        let nextHead: _Node | null = null;
        let nextTail: _Node | null = null;
        while (curr) {
            if (curr.left) {
                if (nextTail) nextTail.next = curr.left;
                else nextHead = curr.left;
                nextTail = curr.left;
            }
            if (curr.right) {
                if (nextTail) nextTail.next = curr.right;
                else nextHead = curr.right;
                nextTail = curr.right;
            }
            curr = curr.next;
        }
        curr = nextHead;
    }
    return root;
}
