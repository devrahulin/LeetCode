class Solution:
    def champagneTower(self, poured: int, query_row: int, query_glass: int) -> float:
        row = [float(poured)]
        for r in range(query_row):
            nxt = [0.0] * (r + 2)
            for c, val in enumerate(row):
                if val > 1.0:
                    overflow = (val - 1.0) / 2.0
                    nxt[c] += overflow
                    nxt[c + 1] += overflow
            row = nxt
        return min(1.0, row[query_glass])
