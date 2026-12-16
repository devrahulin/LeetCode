class Solution {
public:
    int getMoneyAmount(int n) {
        vector<vector<int>> dp(n + 2, vector<int>(n + 2, 0));
        for (int len = 2; len <= n; ++len) {
            for (int l = 1; l + len - 1 <= n; ++l) {
                int r = l + len - 1;
                int best = INT_MAX;
                for (int k = l; k <= r; ++k) {
                    best = min(best, k + max(dp[l][k - 1], dp[k + 1][r]));
                }
                dp[l][r] = best;
            }
        }
        return dp[1][n];
    }
};
