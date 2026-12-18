class Solution {
public:
    int compress(vector<char>& chars) {
        int write = 0, i = 0, n = chars.size();
        while (i < n) {
            char ch = chars[i];
            int j = i;
            while (j < n && chars[j] == ch) ++j;
            chars[write++] = ch;
            int cnt = j - i;
            if (cnt > 1) {
                for (char d : to_string(cnt)) {
                    chars[write++] = d;
                }
            }
            i = j;
        }
        return write;
    }
};
