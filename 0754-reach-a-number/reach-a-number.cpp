class Solution {
public:
    int reachNumber(int target) {
        long long t = abs((long long)target);
        long long sum = 0;
        int steps = 0;
        while (sum < t || (sum - t) % 2 != 0) {
            ++steps;
            sum += steps;
        }
        return steps;
    }
};
