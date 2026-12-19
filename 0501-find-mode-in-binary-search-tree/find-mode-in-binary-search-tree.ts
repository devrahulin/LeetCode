function findMode(root: TreeNode | null): number[] {
    let prev: number | null = null;
    let count = 0;
    let maxCount = 0;
    let modes: number[] = [];

    const stack: TreeNode[] = [];
    let cur: TreeNode | null = root;
    while (cur !== null || stack.length > 0) {
        while (cur !== null) {
            stack.push(cur);
            cur = cur.left;
        }
        cur = stack.pop()!;
        if (prev === cur.val) {
            count++;
        } else {
            prev = cur.val;
            count = 1;
        }
        if (count > maxCount) {
            maxCount = count;
            modes = [cur.val];
        } else if (count === maxCount) {
            modes.push(cur.val);
        }
        cur = cur.right;
    }
    return modes;
}
