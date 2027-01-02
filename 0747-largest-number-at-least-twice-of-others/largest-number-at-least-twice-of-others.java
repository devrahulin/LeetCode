class Solution {
    public int dominantIndex(int[] nums) {
        int max1 = -1, max2 = -1, idx = -1;
        for (int i = 0; i < nums.length; i++) {
            int v = nums[i];
            if (v > max1) {
                max2 = max1;
                max1 = v;
                idx = i;
            } else if (v > max2) {
                max2 = v;
            }
        }
        return max1 >= 2 * max2 ? idx : -1;
    }
}
