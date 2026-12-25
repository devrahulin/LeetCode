from collections import Counter

class Solution:
    def leastInterval(self, tasks: list[str], n: int) -> int:
        freq = Counter(tasks).values()
        mx = max(freq)
        cnt_mx = sum(1 for v in freq if v == mx)
        return max(len(tasks), (mx - 1) * (n + 1) + cnt_mx)
