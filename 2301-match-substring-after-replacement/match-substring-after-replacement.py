from collections import defaultdict

class Solution:
    def matchReplacement(self, s: str, sub: str, mappings: list[list[str]]) -> bool:
        mp = defaultdict(set)
        for old, new in mappings:
            mp[old].add(new)
        n, m = len(s), len(sub)
        for i in range(n - m + 1):
            ok = True
            for j in range(m):
                if s[i + j] != sub[j] and s[i + j] not in mp[sub[j]]:
                    ok = False
                    break
            if ok:
                return True
        return False
