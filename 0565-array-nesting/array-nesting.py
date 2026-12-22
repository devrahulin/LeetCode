class Solution:
    def arrayNesting(self, nums: list[int]) -> int:
        best = 0
        for i in range(len(nums)):
            if nums[i] == -1:
                continue
            length = 0
            cur = i
            while nums[cur] != -1:
                nxt = nums[cur]
                nums[cur] = -1
                cur = nxt
                length += 1
            if length > best:
                best = length
        return best
