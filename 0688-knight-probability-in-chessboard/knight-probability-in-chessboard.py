class Solution:
    def knightProbability(self, n: int, k: int, row: int, column: int) -> float:
        moves = (
            (-2, -1), (-2, 1), (-1, -2), (-1, 2),
            (1, -2), (1, 2), (2, -1), (2, 1),
        )
        dp = [[0.0] * n for _ in range(n)]
        dp[row][column] = 1.0

        for _ in range(k):
            nxt = [[0.0] * n for _ in range(n)]
            for r in range(n):
                for c in range(n):
                    p = dp[r][c]
                    if p > 0.0:
                        share = p / 8.0
                        for dr, dc in moves:
                            nr, nc = r + dr, c + dc
                            if 0 <= nr < n and 0 <= nc < n:
                                nxt[nr][nc] += share
            dp = nxt

        return sum(map(sum, dp))
