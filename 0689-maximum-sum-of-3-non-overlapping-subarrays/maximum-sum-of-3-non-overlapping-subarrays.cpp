class Solution {
public:
    vector<int> maxSumOfThreeSubarrays(vector<int>& nums, int k) {
        int n = nums.size();
        int m = n - k + 1;
        vector<long long> w(m, 0);
        long long win = 0;
        for (int i = 0; i < n; ++i) {
            win += nums[i];
            if (i >= k) win -= nums[i - k];
            if (i >= k - 1) w[i - k + 1] = win;
        }

        vector<int> left(m, 0), right(m, m - 1);
        int best = 0;
        for (int i = 0; i < m; ++i) {
            if (w[i] > w[best]) best = i;
            left[i] = best;
        }
        best = m - 1;
        for (int i = m - 1; i >= 0; --i) {
            if (w[i] >= w[best]) best = i;
            right[i] = best;
        }

        long long maxSum = -1;
        vector<int> ans(3);
        for (int j = k; j <= m - 1 - k; ++j) {
            int l = left[j - k];
            int r = right[j + k];
            long long total = w[l] + w[j] + w[r];
            if (total > maxSum) {
                maxSum = total;
                ans = {l, j, r};
            }
        }
        return ans;
    }
};
