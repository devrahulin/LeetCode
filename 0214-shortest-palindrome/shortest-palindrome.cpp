class Solution {
public:
    string shortestPalindrome(string s) {
        string rev = s;
        reverse(rev.begin(), rev.end());
        string t = s + "#" + rev;
        vector<int> pi(t.size(), 0);
        for (int i = 1; i < (int)t.size(); ++i) {
            int j = pi[i - 1];
            while (j > 0 && t[i] != t[j]) j = pi[j - 1];
            if (t[i] == t[j]) ++j;
            pi[i] = j;
        }
        return rev.substr(0, s.size() - pi.back()) + s;
    }
};
