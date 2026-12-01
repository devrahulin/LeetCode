import math

class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:
        ab = math.lcm(a, b)
        bc = math.lcm(b, c)
        ac = math.lcm(a, c)
        abc = math.lcm(ab, c)

        lo, hi = 1, 2 * 10**9
        while lo < hi:
            mid = (lo + hi) // 2
            cnt = (mid // a + mid // b + mid // c
                   - mid // ab - mid // bc - mid // ac
                   + mid // abc)
            if cnt < n:
                lo = mid + 1
            else:
                hi = mid
        return lo
