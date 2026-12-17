class Solution {
public:
    string toHex(int num) {
        if (num == 0) return "0";
        unsigned int x = num;
        string hex = "0123456789abcdef", res;
        while (x > 0) {
            res.push_back(hex[x & 15]);
            x >>= 4;
        }
        reverse(res.begin(), res.end());
        return res;
    }
};
