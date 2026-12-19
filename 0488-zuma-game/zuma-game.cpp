#include <algorithm>
#include <queue>
#include <string>
#include <unordered_set>
using namespace std;

class Solution {
    static string clean(string s) {
        while (true) {
            bool changed = false;
            string next;
            for (int i = 0; i < (int)s.size(); ) {
                int j = i;
                while (j < (int)s.size() && s[j] == s[i]) ++j;
                if (j - i >= 3) {
                    changed = true;
                } else {
                    next.append(s, i, j - i);
                }
                i = j;
            }
            if (!changed) return s;
            s = move(next);
        }
    }

    static bool possible(const string& b, const string& h) {
        int cb[26] = {}, ch[26] = {};
        for (char c : b) cb[c - 'A']++;
        for (char c : h) ch[c - 'A']++;
        for (int i = 0; i < 26; ++i) {
            if (cb[i] > 0 && cb[i] + ch[i] < 3) return false;
        }
        return true;
    }

public:
    int findMinStep(string board, string hand) {
        sort(hand.begin(), hand.end());
        if (!possible(board, hand)) return -1;

        queue<pair<string, string>> q;
        unordered_set<string> vis;
        q.push({board, hand});
        vis.insert(board + "#" + hand);
        int steps = 0;

        while (!q.empty()) {
            int sz = (int)q.size();
            ++steps;
            while (sz--) {
                auto [b, h] = q.front();
                q.pop();
                for (int j = 0; j < (int)h.size(); ++j) {
                    if (j > 0 && h[j] == h[j - 1]) continue;
                    string nh = h.substr(0, j) + h.substr(j + 1);
                    for (int i = 0; i < (int)b.size(); ++i) {
                        if (i > 0 && b[i - 1] == b[i] && b[i] == h[j]) continue;
                        bool pick = (b[i] == h[j]) || (i > 0 && b[i - 1] == b[i] && b[i] != h[j]);
                        if (!pick) continue;
                        string nb = clean(b.substr(0, i) + h[j] + b.substr(i));
                        if (nb.empty()) return steps;
                        if (nh.empty() || !possible(nb, nh)) continue;
                        string key = nb + "#" + nh;
                        if (vis.insert(key).second) {
                            q.push({nb, nh});
                        }
                    }
                }
            }
        }
        return -1;
    }
};
