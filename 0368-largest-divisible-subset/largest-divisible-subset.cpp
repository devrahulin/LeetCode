class Solution {
public:
    vector<int> largestDivisibleSubset(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        int n = nums.size(), bestLen = 1, bestIdx = 0;
        vector<int> dp(n, 1), parent(n, -1);
        for (int i = 1; i < n; ++i) {
            for (int j = 0; j < i; ++j) {
                if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) {
                    dp[i] = dp[j] + 1;
                    parent[i] = j;
                }
            }
            if (dp[i] > bestLen) {
                bestLen = dp[i];
                bestIdx = i;
            }
        }
        vector<int> res;
        for (int cur = bestIdx; cur != -1; cur = parent[cur]) {
            res.push_back(nums[cur]);
        }
        reverse(res.begin(), res.end());
        return res;
    }
};
