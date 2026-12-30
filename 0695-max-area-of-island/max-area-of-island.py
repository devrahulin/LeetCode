class Solution:
    def maxAreaOfIsland(self, grid: list[list[int]]) -> int:
        m, n = len(grid), len(grid[0])
        best = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 1:
                    grid[r][c] = 0
                    stack = [(r, c)]
                    area = 0
                    while stack:
                        cr, cc = stack.pop()
                        area += 1
                        if cr > 0 and grid[cr - 1][cc] == 1:
                            grid[cr - 1][cc] = 0
                            stack.append((cr - 1, cc))
                        if cr + 1 < m and grid[cr + 1][cc] == 1:
                            grid[cr + 1][cc] = 0
                            stack.append((cr + 1, cc))
                        if cc > 0 and grid[cr][cc - 1] == 1:
                            grid[cr][cc - 1] = 0
                            stack.append((cr, cc - 1))
                        if cc + 1 < n and grid[cr][cc + 1] == 1:
                            grid[cr][cc + 1] = 0
                            stack.append((cr, cc + 1))
                    if area > best:
                        best = area
        return best
