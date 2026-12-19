#include <algorithm>
#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    bool makesquare(vector<int>& matchsticks) {
        if (matchsticks.size() < 4) return false;
        long long total = accumulate(matchsticks.begin(), matchsticks.end(), 0LL);
        if (total % 4 != 0) return false;
        long long side = total / 4;
        sort(matchsticks.rbegin(), matchsticks.rend());
        if (matchsticks[0] > side) return false;

        long long sides[4] = {0, 0, 0, 0};
        auto dfs = [&](auto&& self, int idx) -> bool {
            if (idx == (int)matchsticks.size()) return true;
            for (int i = 0; i < 4; ++i) {
                if (sides[i] + matchsticks[idx] > side) continue;
                bool dup = false;
                for (int j = 0; j < i; ++j) {
                    if (sides[j] == sides[i]) { dup = true; break; }
                }
                if (dup) continue;
                sides[i] += matchsticks[idx];
                if (self(self, idx + 1)) return true;
                sides[i] -= matchsticks[idx];
            }
            return false;
        };
        return dfs(dfs, 0);
    }
};
