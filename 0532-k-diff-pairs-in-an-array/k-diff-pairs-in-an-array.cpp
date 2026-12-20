#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    int findPairs(vector<int>& nums, int k) {
        unordered_map<int, int> cnt;
        for (int x : nums) cnt[x]++;
        int ans = 0;
        for (auto& [x, c] : cnt) {
            if (k == 0) {
                if (c >= 2) ++ans;
            } else if (cnt.count(x + k)) {
                ++ans;
            }
        }
        return ans;
    }
};
