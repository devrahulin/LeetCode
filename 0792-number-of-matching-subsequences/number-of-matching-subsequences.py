class Solution:
    def numMatchingSubseq(self, s: str, words: list[str]) -> int:
        buckets = [[] for _ in range(26)]
        for w in words:
            it = iter(w)
            buckets[ord(next(it)) - 97].append(it)

        ans = 0
        for ch in s:
            idx = ord(ch) - 97
            waiting = buckets[idx]
            buckets[idx] = []
            for it in waiting:
                nxt = next(it, None)
                if nxt is None:
                    ans += 1
                else:
                    buckets[ord(nxt) - 97].append(it)
        return ans
