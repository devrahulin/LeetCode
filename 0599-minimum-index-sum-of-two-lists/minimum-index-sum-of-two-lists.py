class Solution:
    def findRestaurant(self, list1: list[str], list2: list[str]) -> list[str]:
        idx = {s: i for i, s in enumerate(list1)}
        best = float('inf')
        res = []
        for j, s in enumerate(list2):
            if s in idx:
                total = idx[s] + j
                if total < best:
                    best = total
                    res = [s]
                elif total == best:
                    res.append(s)
        return res
