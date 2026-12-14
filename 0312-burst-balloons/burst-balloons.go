func maxCoins(nums []int) int {
    n := len(nums)
    a := make([]int, n+2)
    a[0], a[n+1] = 1, 1
    copy(a[1:], nums)
    dp := make([][]int, n+2)
    for i := range dp {
        dp[i] = make([]int, n+2)
    }
    for length := 2; length <= n+1; length++ {
        for l := 0; l+length <= n+1; l++ {
            r := l + length
            best := 0
            for k := l + 1; k < r; k++ {
                val := a[l]*a[k]*a[r] + dp[l][k] + dp[k][r]
                if val > best {
                    best = val
                }
            }
            dp[l][r] = best
        }
    }
    return dp[0][n+1]
}
