class Solution {
public:
    int maxProfit(int n, vector<vector<int>>& edges, vector<int>& score) {
        vector<int> prereq(n, 0);
        for (const auto& e : edges) {
            prereq[e[1]] |= (1 << e[0]);
        }

        int full = (1 << n) - 1;
        vector<int> dp(1 << n, -1);
        dp[0] = 0;

        for (int mask = 0; mask < full; ++mask) {
            int cur = dp[mask];
            if (cur < 0) continue;
            int pos = __builtin_popcount((unsigned)mask) + 1;
            int rem = full ^ mask;
            while (rem) {
                int v = __builtin_ctz((unsigned)rem);
                rem &= (rem - 1);
                if ((mask & prereq[v]) == prereq[v]) {
                    int nmask = mask | (1 << v);
                    int cand = cur + pos * score[v];
                    if (cand > dp[nmask]) {
                        dp[nmask] = cand;
                    }
                }
            }
        }
        return dp[full];
    }
};
