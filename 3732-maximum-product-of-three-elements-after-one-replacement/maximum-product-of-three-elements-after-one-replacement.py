class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        vals = sorted((abs(x) for x in nums), reverse=True)
        return vals[0] * vals[1] * 100000
