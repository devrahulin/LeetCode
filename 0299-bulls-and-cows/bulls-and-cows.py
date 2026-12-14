class Solution:
    def getHint(self, secret: str, guess: str) -> str:
        bulls = 0
        s_cnt = [0] * 10
        g_cnt = [0] * 10
        for s, g in zip(secret, guess):
            if s == g:
                bulls += 1
            else:
                s_cnt[int(s)] += 1
                g_cnt[int(g)] += 1
        cows = sum(min(a, b) for a, b in zip(s_cnt, g_cnt))
        return f"{bulls}A{cows}B"
