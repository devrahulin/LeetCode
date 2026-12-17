func levelOrder(root *Node) [][]int {
    if root == nil {
        return nil
    }
    var res [][]int
    q := []*Node{root}
    for len(q) > 0 {
        sz := len(q)
        level := make([]int, sz)
        for i := 0; i < sz; i++ {
            cur := q[0]
            q = q[1:]
            level[i] = cur.Val
            for _, ch := range cur.Children {
                q = append(q, ch)
            }
        }
        res = append(res, level)
    }
    return res
}
