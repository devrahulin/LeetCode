func findTilt(root *TreeNode) int {
    total := 0
    var dfs func(node *TreeNode) int
    dfs = func(node *TreeNode) int {
        if node == nil {
            return 0
        }
        l := dfs(node.Left)
        r := dfs(node.Right)
        diff := l - r
        if diff < 0 {
            diff = -diff
        }
        total += diff
        return l + r + node.Val
    }
    dfs(root)
    return total
}
