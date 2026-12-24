#include <cstdlib>
#include <numeric>
#include <string>
using namespace std;

class Solution {
public:
    string fractionAddition(string expression) {
        long long num = 0, den = 1;
        int n = (int)expression.size(), i = 0;
        while (i < n) {
            long long sign = 1;
            if (expression[i] == '+' || expression[i] == '-') {
                if (expression[i] == '-') sign = -1;
                ++i;
            }
            long long a = 0;
            while (i < n && expression[i] != '/') {
                a = a * 10 + (expression[i++] - '0');
            }
            ++i; // skip '/'
            long long b = 0;
            while (i < n && expression[i] != '+' && expression[i] != '-') {
                b = b * 10 + (expression[i++] - '0');
            }
            num = num * b + sign * a * den;
            den *= b;
            long long g = gcd(llabs(num), den);
            num /= g;
            den /= g;
        }
        return to_string(num) + "/" + to_string(den);
    }
};
