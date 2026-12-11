func maximalSquare(matrix [][]byte) int {
    m, n := len(matrix), len(matrix[0])
    dp := make([]int, n+1)
    maxSide, prev := 0, 0
    for i := 1; i <= m; i++ {
        prev = 0
        for j := 1; j <= n; j++ {
            temp := dp[j]
            if matrix[i-1][j-1] == '1' {
                mn := dp[j]
                if dp[j-1] < mn {
                    mn = dp[j-1]
                }
                if prev < mn {
                    mn = prev
                }
                dp[j] = mn + 1
                if dp[j] > maxSide {
                    maxSide = dp[j]
                }
            } else {
                dp[j] = 0
            }
            prev = temp
        }
    }
    return maxSide * maxSide
}
