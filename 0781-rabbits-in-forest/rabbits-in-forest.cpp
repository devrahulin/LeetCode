class Solution {
public:
    int numRabbits(vector<int>& answers) {
        unordered_map<int, int> cnt;
        for (int a : answers) cnt[a]++;
        int total = 0;
        for (auto& [a, c] : cnt) {
            int g = a + 1;
            total += ((c + g - 1) / g) * g;
        }
        return total;
    }
};
