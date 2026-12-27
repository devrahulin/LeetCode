#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
    int getHeight(TreeNode* node) {
        if (!node) return -1;
        return 1 + max(getHeight(node->left), getHeight(node->right));
    }

    void fill(TreeNode* node, vector<vector<string>>& res, int r, int c, int h) {
        if (!node) return;
        res[r][c] = to_string(node->val);
        if (r == h) return;
        int offset = 1 << (h - r - 1);
        fill(node->left, res, r + 1, c - offset, h);
        fill(node->right, res, r + 1, c + offset, h);
    }

public:
    vector<vector<string>> printTree(TreeNode* root) {
        int h = getHeight(root);
        int rows = h + 1;
        int cols = (1 << (h + 1)) - 1;
        vector<vector<string>> res(rows, vector<string>(cols, ""));
        fill(root, res, 0, (cols - 1) / 2, h);
        return res;
    }
};
