import java.util.ArrayDeque;
import java.util.Queue;

class Solution {
    public int findBottomLeftValue(TreeNode root) {
        Queue<TreeNode> q = new ArrayDeque<>();
        q.offer(root);
        int res = root.val;
        while (!q.isEmpty()) {
            TreeNode node = q.poll();
            res = node.val;
            if (node.right != null) q.offer(node.right);
            if (node.left != null) q.offer(node.left);
        }
        return res;
    }
}
