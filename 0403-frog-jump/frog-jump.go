func canCross(stones []int) bool {
    dp := make(map[int]map[int]bool, len(stones))
    for _, s := range stones {
        dp[s] = make(map[int]bool)
    }
    dp[0][0] = true
    target := stones[len(stones)-1]
    for _, s := range stones {
        for k := range dp[s] {
            for step := k - 1; step <= k+1; step++ {
                if step > 0 {
                    if _, ok := dp[s+step]; ok {
                        if s+step == target {
                            return true
                        }
                        dp[s+step][step] = true
                    }
                }
            }
        }
    }
    return len(dp[target]) > 0
}
