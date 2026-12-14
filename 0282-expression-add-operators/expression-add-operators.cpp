class Solution {
public:
    vector<string> addOperators(string num, int target) {
        vector<string> res;
        int n = num.size();
        function<void(int, long long, long long, string)> dfs = [&](int idx, long long val, long long last, string path) {
            if (idx == n) {
                if (val == target) res.push_back(path);
                return;
            }
            for (int i = idx; i < n; ++i) {
                if (i > idx && num[idx] == '0') break;
                string s = num.substr(idx, i - idx + 1);
                long long cur = stoll(s);
                if (idx == 0) {
                    dfs(i + 1, cur, cur, s);
                } else {
                    dfs(i + 1, val + cur, cur, path + "+" + s);
                    dfs(i + 1, val - cur, -cur, path + "-" + s);
                    dfs(i + 1, val - last + last * cur, last * cur, path + "*" + s);
                }
            }
        };
        dfs(0, 0, 0, "");
        return res;
    }
};
