func largestValues(root *TreeNode) []int {
    if root == nil {
        return nil
    }
    var res []int
    q := []*TreeNode{root}
    for len(q) > 0 {
        sz := len(q)
        mx := q[0].Val
        for i := 0; i < sz; i++ {
            node := q[i]
            if node.Val > mx {
                mx = node.Val
            }
            if node.Left != nil {
                q = append(q, node.Left)
            }
            if node.Right != nil {
                q = append(q, node.Right)
            }
        }
        res = append(res, mx)
        q = q[sz:]
    }
    return res
}
