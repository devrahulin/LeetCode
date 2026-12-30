class Solution:
    def kthDistinct(self, arr: list[str], k: int) -> str:
        counts = {}
        for s in arr:
            counts[s] = counts.get(s, 0) + 1
        for s in arr:
            if counts[s] == 1:
                k -= 1
                if k == 0:
                    return s
        return ""
