class WordFilter:
    def __init__(self, words: list[str]):
        self.lookup = {}
        for idx, word in enumerate(words):
            L = len(word)
            for i in range(1, L + 1):
                pref = word[:i]
                for j in range(L):
                    self.lookup[word[j:] + "#" + pref] = idx

    def f(self, pref: str, suff: str) -> int:
        return self.lookup.get(suff + "#" + pref, -1)
