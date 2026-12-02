class Solution {
public:
    vector<vector<string>> findLadders(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> dict(wordList.begin(), wordList.end());
        vector<vector<string>> res;
        if (!dict.count(endWord)) return res;

        unordered_map<string, vector<string>> parents;
        unordered_set<string> curLevel{beginWord};
        dict.erase(beginWord);
        bool found = false;

        while (!curLevel.empty() && !found) {
            unordered_set<string> nextLevel;
            for (const string& w : curLevel) {
                string cur = w;
                for (int i = 0; i < (int)cur.size(); ++i) {
                    char orig = cur[i];
                    for (char c = 'a'; c <= 'z'; ++c) {
                        if (c == orig) continue;
                        cur[i] = c;
                        if (dict.count(cur)) {
                            nextLevel.insert(cur);
                            parents[cur].push_back(w);
                            if (cur == endWord) found = true;
                        }
                    }
                    cur[i] = orig;
                }
            }
            for (const string& w : nextLevel) {
                dict.erase(w);
            }
            curLevel = move(nextLevel);
        }

        if (!found) return res;

        vector<string> path{endWord};
        function<void(const string&)> dfs = [&](const string& word) {
            if (word == beginWord) {
                res.push_back(vector<string>(path.rbegin(), path.rend()));
                return;
            }
            for (const string& p : parents[word]) {
                path.push_back(p);
                dfs(p);
                path.pop_back();
            }
        };
        dfs(endWord);
        return res;
    }
};
