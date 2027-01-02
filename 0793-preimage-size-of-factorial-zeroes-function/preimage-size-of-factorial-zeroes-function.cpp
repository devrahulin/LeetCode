class Solution {
    long long zeros(long long x) {
        long long res = 0;
        while (x > 0) {
            x /= 5;
            res += x;
        }
        return res;
    }
public:
    int preimageSizeFZF(int k) {
        long long lo = 0, hi = 5LL * k;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long z = zeros(mid);
            if (z == k) return 5;
            if (z < k) lo = mid + 1;
            else hi = mid - 1;
        }
        return 0;
    }
};
