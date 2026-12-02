func wordBreak(s string, wordDict []string) bool {
    dict := make(map[string]struct{}, len(wordDict))
    maxLen := 0
    for _, w := range wordDict {
        dict[w] = struct{}{}
        if len(w) > maxLen {
            maxLen = len(w)
        }
    }

    n := len(s)
    dp := make([]bool, n+1)
    dp[0] = true

    for i := 1; i <= n; i++ {
        start := i - maxLen
        if start < 0 {
            start = 0
        }
        for j := start; j < i; j++ {
            if dp[j] {
                if _, ok := dict[s[j:i]]; ok {
                    dp[i] = true
                    break
                }
            }
        }
    }

    return dp[n]
}
