#include <vector>
using namespace std;

class Solution {
public:
    bool canIWin(int maxChoosableInteger, int desiredTotal) {
        if (desiredTotal <= 0) return true;
        int sum = maxChoosableInteger * (maxChoosableInteger + 1) / 2;
        if (sum < desiredTotal) return false;
        if (sum == desiredTotal) return (maxChoosableInteger % 2) == 1;

        vector<signed char> memo(1 << maxChoosableInteger, 0);
        auto dfs = [&](auto&& self, int mask, int rem) -> bool {
            if (memo[mask] != 0) return memo[mask] == 1;
            for (int i = maxChoosableInteger; i >= 1; --i) {
                int bit = 1 << (i - 1);
                if (mask & bit) continue;
                if (i >= rem || !self(self, mask | bit, rem - i)) {
                    memo[mask] = 1;
                    return true;
                }
            }
            memo[mask] = -1;
            return false;
        };
        return dfs(dfs, 0, desiredTotal);
    }
};
