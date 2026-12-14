var serialize = function(root) {
    const out = [];
    const dfs = (node) => {
        if (!node) {
            out.push('#');
            return;
        }
        out.push(String(node.val));
        dfs(node.left);
        dfs(node.right);
    };
    dfs(root);
    return out.join(',');
};

var deserialize = function(data) {
    const vals = data.split(',');
    let i = 0;
    const dfs = () => {
        const v = vals[i++];
        if (v === '#') return null;
        const node = new TreeNode(Number(v));
        node.left = dfs();
        node.right = dfs();
        return node;
    };
    return dfs();
};
