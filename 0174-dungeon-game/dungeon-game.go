func calculateMinimumHP(dungeon [][]int) int {
    m, n := len(dungeon), len(dungeon[0])
    dp := make([]int, n+1)
    const inf = int(1e9)
    for j := 0; j <= n; j++ {
        dp[j] = inf
    }
    dp[n-1] = 1
    for i := m - 1; i >= 0; i-- {
        for j := n - 1; j >= 0; j-- {
            need := dp[j]
            if dp[j+1] < need {
                need = dp[j+1]
            }
            need -= dungeon[i][j]
            if need < 1 {
                need = 1
            }
            dp[j] = need
        }
    }
    return dp[0]
}
