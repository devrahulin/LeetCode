class Solution:
    def isPrefixString(self, s: str, words: list[str]) -> bool:
        pos = 0
        n = len(s)
        for w in words:
            if pos == n:
                return True
            if not s.startswith(w, pos):
                return False
            pos += len(w)
        return pos == n
