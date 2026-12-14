class NumArray {
    vector<int> bit, a;
    int n;
    void add(int i, int delta) {
        for (++i; i <= n; i += i & -i) bit[i] += delta;
    }
    int prefix(int i) {
        int s = 0;
        for (++i; i > 0; i -= i & -i) s += bit[i];
        return s;
    }
public:
    NumArray(vector<int>& nums) : n(nums.size()), a(nums), bit(nums.size() + 1, 0) {
        for (int i = 0; i < n; ++i) add(i, nums[i]);
    }

    void update(int index, int val) {
        add(index, val - a[index]);
        a[index] = val;
    }

    int sumRange(int left, int right) {
        return prefix(right) - (left > 0 ? prefix(left - 1) : 0);
    }
};
