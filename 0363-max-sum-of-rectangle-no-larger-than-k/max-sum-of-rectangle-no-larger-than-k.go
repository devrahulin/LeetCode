func maxSumSubmatrix(matrix [][]int, k int) int {
    m, n := len(matrix), len(matrix[0])
    ans := -1 << 60
    for top := 0; top < m; top++ {
        colSum := make([]int, n)
        for bot := top; bot < m; bot++ {
            for c := 0; c < n; c++ {
                colSum[c] += matrix[bot][c]
            }
            cur, best := 0, -1<<60
            for _, v := range colSum {
                if cur > 0 {
                    cur += v
                } else {
                    cur = v
                }
                if cur > best {
                    best = cur
                }
            }
            if best <= k {
                if best > ans {
                    ans = best
                }
                continue
            }
            for l := 0; l < n; l++ {
                s := 0
                for r := l; r < n; r++ {
                    s += colSum[r]
                    if s <= k && s > ans {
                        ans = s
                    }
                }
            }
        }
    }
    return ans
}
