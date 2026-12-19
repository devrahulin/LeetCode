#include <stack>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {
        unordered_map<int, int> ng;
        stack<int> st;
        for (int x : nums2) {
            while (!st.empty() && st.top() < x) {
                ng[st.top()] = x;
                st.pop();
            }
            st.push(x);
        }
        vector<int> res;
        res.reserve(nums1.size());
        for (int x : nums1) {
            auto it = ng.find(x);
            res.push_back(it == ng.end() ? -1 : it->second);
        }
        return res;
    }
};
