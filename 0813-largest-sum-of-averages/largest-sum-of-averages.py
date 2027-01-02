class Solution:
    def largestSumOfAverages(self, nums: list[int], k: int) -> float:
        n = len(nums)
        pref = [0.0] * (n + 1)
        for i, x in enumerate(nums):
            pref[i + 1] = pref[i] + x

        dp = [(pref[n] - pref[i]) / (n - i) for i in range(n)]
        for _ in range(k - 1):
            for i in range(n):
                for j in range(i + 1, n):
                    cand = (pref[j] - pref[i]) / (j - i) + dp[j]
                    if cand > dp[i]:
                        dp[i] = cand
        return dp[0]
