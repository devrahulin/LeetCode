function findTarget(root: TreeNode | null, k: number): boolean {
    const seen = new Set<number>();
    const dfs = (node: TreeNode | null): boolean => {
        if (!node) return false;
        if (seen.has(k - node.val)) return true;
        seen.add(node.val);
        return dfs(node.left) || dfs(node.right);
    };
    return dfs(root);
}
