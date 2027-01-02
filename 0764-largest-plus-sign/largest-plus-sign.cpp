class Solution {
public:
    int orderOfLargestPlusSign(int n, vector<vector<int>>& mines) {
        vector<vector<int>> dp(n, vector<int>(n, n));
        for (const auto& m : mines) {
            dp[m[0]][m[1]] = 0;
        }
        for (int i = 0; i < n; ++i) {
            int l = 0, r = 0, u = 0, d = 0;
            for (int j = 0, k = n - 1; j < n; ++j, --k) {
                l = (dp[i][j] == 0 ? 0 : l + 1);
                dp[i][j] = min(dp[i][j], l);
                r = (dp[i][k] == 0 ? 0 : r + 1);
                dp[i][k] = min(dp[i][k], r);
                u = (dp[j][i] == 0 ? 0 : u + 1);
                dp[j][i] = min(dp[j][i], u);
                d = (dp[k][i] == 0 ? 0 : d + 1);
                dp[k][i] = min(dp[k][i], d);
            }
        }
        int ans = 0;
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                ans = max(ans, dp[i][j]);
            }
        }
        return ans;
    }
};
