class Solution:
    def minimumDeleteSum(self, s1: str, s2: str) -> int:
        ords1 = [ord(c) for c in s1]
        ords2 = [ord(c) for c in s2]
        n = len(ords2)
        dp = [0] * (n + 1)

        for c1 in ords1:
            prev = 0
            for j, c2 in enumerate(ords2):
                temp = dp[j + 1]
                if c1 == c2:
                    dp[j + 1] = prev + c1
                elif dp[j] > dp[j + 1]:
                    dp[j + 1] = dp[j]
                prev = temp

        return sum(ords1) + sum(ords2) - 2 * dp[n]
