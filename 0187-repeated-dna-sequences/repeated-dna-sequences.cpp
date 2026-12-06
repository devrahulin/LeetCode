class Solution {
public:
    vector<string> findRepeatedDnaSequences(string s) {
        if (s.size() < 10) return {};
        unordered_set<string> seen, added;
        vector<string> res;
        for (int i = 0; i + 10 <= (int)s.size(); ++i) {
            string sub = s.substr(i, 10);
            if (seen.count(sub)) {
                if (!added.count(sub)) {
                    res.push_back(sub);
                    added.insert(sub);
                }
            } else {
                seen.insert(sub);
            }
        }
        return res;
    }
};
