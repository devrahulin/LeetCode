class Solution {
    public int[][] updateMatrix(int[][] mat) {
        int m = mat.length, n = mat[0].length;
        int inf = m + n;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                if (mat[i][j] == 0) continue;
                int top = i > 0 ? mat[i - 1][j] : inf;
                int left = j > 0 ? mat[i][j - 1] : inf;
                mat[i][j] = Math.min(top, left) + 1;
            }
        }
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                if (mat[i][j] == 0) continue;
                int bottom = i < m - 1 ? mat[i + 1][j] : inf;
                int right = j < n - 1 ? mat[i][j + 1] : inf;
                mat[i][j] = Math.min(mat[i][j], Math.min(bottom, right) + 1);
            }
        }
        return mat;
    }
}
