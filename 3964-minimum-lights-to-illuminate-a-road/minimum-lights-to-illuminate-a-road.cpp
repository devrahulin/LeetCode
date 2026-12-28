#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minLights(vector<int>& lights) {
        int n = static_cast<int>(lights.size());
        vector<int> diff(n + 1, 0);
        for (int i = 0; i < n; ++i) {
            if (lights[i] > 0) {
                int l = max(0, i - lights[i]);
                int r = min(n - 1, i + lights[i]);
                diff[l] += 1;
                diff[r + 1] -= 1;
            }
        }

        int cov = 0;
        vector<char> covered(n, 0);
        for (int i = 0; i < n; ++i) {
            cov += diff[i];
            covered[i] = (cov > 0);
        }

        int ans = 0;
        for (int i = 0; i < n; ) {
            if (!covered[i]) {
                ++ans;
                i += 3;
            } else {
                ++i;
            }
        }
        return ans;
    }
};
