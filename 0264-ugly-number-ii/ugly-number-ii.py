class Solution:
    def nthUglyNumber(self, n: int) -> int:
        dp = [1] * n
        i2 = i3 = i5 = 0
        for i in range(1, n):
            nxt = min(dp[i2] * 2, dp[i3] * 3, dp[i5] * 5)
            dp[i] = nxt
            if nxt == dp[i2] * 2:
                i2 += 1
            if nxt == dp[i3] * 3:
                i3 += 1
            if nxt == dp[i5] * 5:
                i5 += 1
        return dp[-1]
