var minDiffInBST = function(root) {
    let prev = null;
    let best = Infinity;
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        if (prev !== null && node.val - prev < best) {
            best = node.val - prev;
        }
        prev = node.val;
        inorder(node.right);
    }
    inorder(root);
    return best;
};
