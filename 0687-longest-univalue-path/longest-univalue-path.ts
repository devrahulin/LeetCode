/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */

function longestUnivaluePath(root: TreeNode | null): number {
    let best = 0;

    function dfs(node: TreeNode | null): number {
        if (node === null) {
            return 0;
        }
        const left = dfs(node.left);
        const right = dfs(node.right);
        const leftPath = node.left !== null && node.left.val === node.val ? left + 1 : 0;
        const rightPath = node.right !== null && node.right.val === node.val ? right + 1 : 0;
        best = Math.max(best, leftPath + rightPath);
        return Math.max(leftPath, rightPath);
    }

    dfs(root);
    return best;
}
