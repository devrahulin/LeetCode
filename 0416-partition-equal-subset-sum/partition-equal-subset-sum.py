class Solution:
    def canPartition(self, nums: list[int]) -> bool:
        total = sum(nums)
        if total % 2 == 1:
            return False
        target = total // 2
        dp = 1
        for x in nums:
            dp |= dp << x
        return bool((dp >> target) & 1)
