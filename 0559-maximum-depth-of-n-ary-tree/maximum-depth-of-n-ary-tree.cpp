#include <algorithm>
using namespace std;

class Solution {
public:
    int maxDepth(Node* root) {
        if (!root) return 0;
        int best = 0;
        for (Node* child : root->children) {
            best = max(best, maxDepth(child));
        }
        return best + 1;
    }
};
