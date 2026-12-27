#include <algorithm>
using namespace std;

class Solution {
    long long dfs(TreeNode* node, int minVal) {
        if (!node) return -1;
        if (node->val > minVal) return node->val;
        long long l = dfs(node->left, minVal);
        long long r = dfs(node->right, minVal);
        if (l == -1) return r;
        if (r == -1) return l;
        return min(l, r);
    }

public:
    int findSecondMinimumValue(TreeNode* root) {
        return (int)dfs(root, root->val);
    }
};
