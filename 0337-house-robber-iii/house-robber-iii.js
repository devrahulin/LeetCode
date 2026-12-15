var rob = function(root) {
    const dfs = (node) => {
        if (!node) return [0, 0];
        const left = dfs(node.left);
        const right = dfs(node.right);
        const take = node.val + left[1] + right[1];
        const skip = Math.max(left[0], left[1]) + Math.max(right[0], right[1]);
        return [take, skip];
    };
    const [take, skip] = dfs(root);
    return Math.max(take, skip);
};
