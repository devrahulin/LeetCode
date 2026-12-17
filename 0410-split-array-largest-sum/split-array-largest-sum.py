class Solution:
    def splitArray(self, nums: list[int], k: int) -> int:
        def can(limit):
            parts, cur = 1, 0
            for x in nums:
                if cur + x > limit:
                    parts += 1
                    cur = x
                else:
                    cur += x
            return parts <= k

        l, r = max(nums), sum(nums)
        while l < r:
            mid = (l + r) // 2
            if can(mid):
                r = mid
            else:
                l = mid + 1
        return l
