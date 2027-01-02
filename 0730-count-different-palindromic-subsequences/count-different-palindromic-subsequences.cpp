class Solution {
public:
    int countPalindromicSubsequences(string s) {
        const long long MOD = 1e9 + 7;
        int n = s.size();
        vector<int> prev(n, -1), next(n, n);
        int last[4] = {-1, -1, -1, -1};
        for (int i = 0; i < n; ++i) {
            int c = s[i] - 'a';
            prev[i] = last[c];
            last[c] = i;
        }
        int nxt[4] = {n, n, n, n};
        for (int i = n - 1; i >= 0; --i) {
            int c = s[i] - 'a';
            next[i] = nxt[c];
            nxt[c] = i;
        }

        vector<vector<long long>> dp(n, vector<long long>(n, 0));
        for (int i = 0; i < n; ++i) dp[i][i] = 1;

        for (int len = 2; len <= n; ++len) {
            for (int i = 0; i + len - 1 < n; ++i) {
                int j = i + len - 1;
                if (s[i] != s[j]) {
                    dp[i][j] = (dp[i + 1][j] + dp[i][j - 1] - dp[i + 1][j - 1] + MOD) % MOD;
                } else {
                    int l = next[i], r = prev[j];
                    if (l > r) {
                        dp[i][j] = (2 * dp[i + 1][j - 1] + 2) % MOD;
                    } else if (l == r) {
                        dp[i][j] = (2 * dp[i + 1][j - 1] + 1) % MOD;
                    } else {
                        dp[i][j] = (2 * dp[i + 1][j - 1] - dp[l + 1][r - 1] + MOD) % MOD;
                    }
                }
            }
        }
        return (int)dp[0][n - 1];
    }
};
