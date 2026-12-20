class Solution:
    def subArrayRanges(self, nums: list[int]) -> int:
        def sum_bound(is_max: bool) -> int:
            n = len(nums)
            st = []
            res = 0
            for i in range(n + 1):
                while st and (i == n or (nums[st[-1]] <= nums[i] if is_max else nums[st[-1]] >= nums[i])):
                    mid = st.pop()
                    left = mid - (st[-1] if st else -1)
                    right = i - mid
                    res += nums[mid] * left * right
                st.append(i)
            return res

        return sum_bound(True) - sum_bound(False)
