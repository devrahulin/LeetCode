#include <string>
#include <vector>
using namespace std;

class Solution {
    static bool isSubseq(const string& w, const string& s) {
        size_t i = 0;
        for (size_t j = 0; j < s.size() && i < w.size(); ++j) {
            if (w[i] == s[j]) ++i;
        }
        return i == w.size();
    }

public:
    string findLongestWord(string s, vector<string>& dictionary) {
        string best;
        for (const string& w : dictionary) {
            if (w.size() < best.size() || (w.size() == best.size() && w >= best)) continue;
            if (isSubseq(w, s)) best = w;
        }
        return best;
    }
};
