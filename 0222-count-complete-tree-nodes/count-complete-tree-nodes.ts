function countNodes(root: TreeNode | null): number {
    if (!root) return 0;
    let lh = 0, rh = 0;
    let l: TreeNode | null = root, r: TreeNode | null = root;
    while (l) { lh++; l = l.left; }
    while (r) { rh++; r = r.right; }
    if (lh === rh) return (1 << lh) - 1;
    return 1 + countNodes(root.left) + countNodes(root.right);
}
