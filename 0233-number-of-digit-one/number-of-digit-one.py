class Solution:
    def countDigitOne(self, n: int) -> int:
        ans = 0
        k = 1
        while k <= n:
            div = k * 10
            ans += (n // div) * k + min(max(n % div - k + 1, 0), k)
            k *= 10
        return ans
