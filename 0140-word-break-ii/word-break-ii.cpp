class Solution {
public:
    vector<string> wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> dict(wordDict.begin(), wordDict.end());
        unordered_map<int, vector<string>> memo;
        int n = s.size();
        function<vector<string>(int)> dfs = [&](int i) -> vector<string> {
            if (memo.count(i)) return memo[i];
            if (i == n) return {""};
            vector<string> res;
            for (int j = i + 1; j <= n; ++j) {
                string word = s.substr(i, j - i);
                if (dict.count(word)) {
                    for (const string& tail : dfs(j)) {
                        res.push_back(tail.empty() ? word : word + " " + tail);
                    }
                }
            }
            return memo[i] = res;
        };
        return dfs(0);
    }
};
