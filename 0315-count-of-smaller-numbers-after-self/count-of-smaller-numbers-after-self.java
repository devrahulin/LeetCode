class Solution {
    public List<Integer> countSmaller(int[] nums) {
        int offset = 10001;
        int size = 20002;
        int[] bit = new int[size + 1];
        Integer[] res = new Integer[nums.length];
        for (int i = nums.length - 1; i >= 0; i--) {
            int x = nums[i] + offset;
            int sum = 0;
            for (int idx = x - 1; idx > 0; idx -= idx & -idx) sum += bit[idx];
            res[i] = sum;
            for (int idx = x; idx <= size; idx += idx & -idx) bit[idx]++;
        }
        return Arrays.asList(res);
    }
}
