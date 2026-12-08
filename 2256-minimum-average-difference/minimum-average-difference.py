class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        total = sum(nums)
        pref = 0
        best_diff = float('inf')
        best_idx = 0
        for i, x in enumerate(nums):
            pref += x
            left_avg = pref // (i + 1)
            right_avg = (total - pref) // (n - i - 1) if i < n - 1 else 0
            diff = abs(left_avg - right_avg)
            if diff < best_diff:
                best_diff = diff
                best_idx = i
        return best_idx
