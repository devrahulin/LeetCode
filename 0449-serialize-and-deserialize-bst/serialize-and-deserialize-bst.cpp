class Codec {
public:
    string serialize(TreeNode* root) {
        string out;
        function<void(TreeNode*)> dfs = [&](TreeNode* node) {
            if (!node) return;
            out += to_string(node->val) + " ";
            dfs(node->left);
            dfs(node->right);
        };
        dfs(root);
        return out;
    }

    TreeNode* deserialize(string data) {
        istringstream iss(data);
        vector<int> vals;
        int x;
        while (iss >> x) vals.push_back(x);
        int idx = 0;
        function<TreeNode*(int, int)> build = [&](int lo, int hi) -> TreeNode* {
            if (idx >= (int)vals.size() || vals[idx] < lo || vals[idx] > hi) return nullptr;
            int v = vals[idx++];
            TreeNode* node = new TreeNode(v);
            node->left = build(lo, v);
            node->right = build(v, hi);
            return node;
        };
        return build(INT_MIN, INT_MAX);
    }
};
