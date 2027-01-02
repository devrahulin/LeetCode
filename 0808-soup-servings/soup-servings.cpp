class Solution {
    double memo[200][200];
    bool vis[200][200];

    double dfs(int a, int b) {
        if (a <= 0 && b <= 0) return 0.5;
        if (a <= 0) return 1.0;
        if (b <= 0) return 0.0;
        if (vis[a][b]) return memo[a][b];
        vis[a][b] = true;
        return memo[a][b] = 0.25 * (
            dfs(a - 4, b) +
            dfs(a - 3, b - 1) +
            dfs(a - 2, b - 2) +
            dfs(a - 1, b - 3)
        );
    }
public:
    double soupServings(int n) {
        if (n >= 4800) return 1.0;
        int m = (n + 24) / 25;
        memset(vis, 0, sizeof(vis));
        return dfs(m, m);
    }
};
