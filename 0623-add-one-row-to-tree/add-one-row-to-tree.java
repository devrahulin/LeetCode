class Solution {
    public TreeNode addOneRow(TreeNode root, int val, int depth) {
        if (depth == 1) {
            return new TreeNode(val, root, null);
        }
        dfs(root, val, depth - 1);
        return root;
    }

    private void dfs(TreeNode node, int val, int rem) {
        if (node == null) return;
        if (rem == 1) {
            node.left = new TreeNode(val, node.left, null);
            node.right = new TreeNode(val, null, node.right);
            return;
        }
        dfs(node.left, val, rem - 1);
        dfs(node.right, val, rem - 1);
    }
}
