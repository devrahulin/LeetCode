class Solution:
    def minimumCost(self, nums: List[int], cost: List[int], k: int) -> int:
        n = len(nums)
        pn = [0] * (n + 1)
        pc = [0] * (n + 1)
        for i in range(n):
            pn[i + 1] = pn[i] + nums[i]
            pc[i + 1] = pc[i] + cost[i]
        total_c = pc[n]
        dp = [float('inf')] * (n + 1)
        dp[0] = 0
        for r in range(1, n + 1):
            for l in range(r):
                val = dp[l] + pn[r] * (pc[r] - pc[l]) + k * (total_c - pc[l])
                if val < dp[r]:
                    dp[r] = val
        return dp[n]
