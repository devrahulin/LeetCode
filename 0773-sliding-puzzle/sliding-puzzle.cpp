class Solution {
public:
    int slidingPuzzle(vector<vector<int>>& board) {
        string start;
        for (const auto& row : board) {
            for (int v : row) start.push_back('0' + v);
        }
        const string target = "123450";
        if (start == target) return 0;

        static const vector<vector<int>> adj = {
            {1, 3}, {0, 2, 4}, {1, 5},
            {0, 4}, {1, 3, 5}, {2, 4}
        };

        unordered_set<string> seen{start};
        queue<string> q;
        q.push(start);
        int steps = 0;

        while (!q.empty()) {
            ++steps;
            int sz = q.size();
            while (sz--) {
                string cur = q.front();
                q.pop();
                int z = cur.find('0');
                for (int nxt : adj[z]) {
                    swap(cur[z], cur[nxt]);
                    if (cur == target) return steps;
                    if (seen.insert(cur).second) {
                        q.push(cur);
                    }
                    swap(cur[z], cur[nxt]);
                }
            }
        }
        return -1;
    }
};
