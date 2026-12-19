class Solution:
    def findAllConcatenatedWordsInADict(self, words: list[str]) -> list[str]:
        words.sort(key=len)
        seen = set()
        res = []
        min_len = float('inf')
        max_len = 0
        for w in words:
            n = len(w)
            if seen and n >= 2 * min_len:
                dp = [False] * (n + 1)
                dp[0] = True
                for i in range(min_len, n + 1):
                    for j in range(max(0, i - max_len), i - min_len + 1):
                        if dp[j] and w[j:i] in seen:
                            dp[i] = True
                            break
                if dp[n]:
                    res.append(w)
                    continue
            seen.add(w)
            if n < min_len:
                min_len = n
            if n > max_len:
                max_len = n
        return res
