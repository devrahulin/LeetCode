class Solution {
public:
    int pathSum(TreeNode* root, int targetSum) {
        unordered_map<long long, int> pref;
        pref[0] = 1;
        function<int(TreeNode*, long long)> dfs = [&](TreeNode* node, long long cur) -> int {
            if (!node) return 0;
            cur += node->val;
            int cnt = pref.count(cur - targetSum) ? pref[cur - targetSum] : 0;
            pref[cur]++;
            cnt += dfs(node->left, cur) + dfs(node->right, cur);
            pref[cur]--;
            return cnt;
        };
        return dfs(root, 0);
    }
};
