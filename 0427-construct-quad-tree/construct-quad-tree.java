class Solution {
    public Node construct(int[][] grid) {
        return build(grid, 0, 0, grid.length);
    }

    private Node build(int[][] g, int r, int c, int len) {
        boolean same = true;
        int val = g[r][c];
        for (int i = r; i < r + len && same; i++) {
            for (int j = c; j < c + len; j++) {
                if (g[i][j] != val) {
                    same = false;
                    break;
                }
            }
        }
        if (same) return new Node(val == 1, true);
        int half = len / 2;
        return new Node(
            true,
            false,
            build(g, r, c, half),
            build(g, r, c + half, half),
            build(g, r + half, c, half),
            build(g, r + half, c + half, half)
        );
    }
}
