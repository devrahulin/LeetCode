function searchBST(root: TreeNode | null, val: number): TreeNode | null {
    let cur = root;
    while (cur !== null && cur.val !== val) {
        cur = val < cur.val ? cur.left : cur.right;
    }
    return cur;
};
