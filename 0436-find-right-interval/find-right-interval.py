from bisect import bisect_left

class Solution:
    def findRightInterval(self, intervals: list[list[int]]) -> list[int]:
        starts = sorted((s, i) for i, (s, _) in enumerate(intervals))
        keys = [s for s, _ in starts]
        res = []
        for _, e in intervals:
            idx = bisect_left(keys, e)
            res.append(starts[idx][1] if idx < len(starts) else -1)
        return res
