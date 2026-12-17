class Solution {
public:
    int characterReplacement(string s, int k) {
        int cnt[26] = {0}, l = 0, maxFreq = 0, ans = 0;
        for (int r = 0; r < (int)s.size(); ++r) {
            maxFreq = max(maxFreq, ++cnt[s[r] - 'A']);
            while (r - l + 1 - maxFreq > k) {
                --cnt[s[l++] - 'A'];
            }
            ans = max(ans, r - l + 1);
        }
        return ans;
    }
};
