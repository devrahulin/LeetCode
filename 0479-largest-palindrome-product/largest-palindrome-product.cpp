class Solution {
public:
    int largestPalindrome(int n) {
        if (n == 1) return 9;
        long long upper = 1;
        for (int i = 0; i < n; ++i) upper *= 10;
        long long lower = upper / 10;
        upper -= 1;

        for (long long left = upper; left >= lower; --left) {
            long long p = left, t = left;
            while (t > 0) {
                p = p * 10 + (t % 10);
                t /= 10;
            }
            for (long long d = upper; d * d >= p; --d) {
                if (p % d == 0) {
                    return (int)(p % 1337);
                }
            }
        }
        return -1;
    }
};
