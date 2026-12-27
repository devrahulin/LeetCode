#include <numeric>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int calPoints(vector<string>& operations) {
        vector<int> st;
        for (const string& op : operations) {
            if (op == "+") {
                int n = (int)st.size();
                st.push_back(st[n - 1] + st[n - 2]);
            } else if (op == "D") {
                st.push_back(st.back() * 2);
            } else if (op == "C") {
                st.pop_back();
            } else {
                st.push_back(stoi(op));
            }
        }
        return accumulate(st.begin(), st.end(), 0);
    }
};
