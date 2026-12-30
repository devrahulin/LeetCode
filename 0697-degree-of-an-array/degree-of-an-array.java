class Solution {
    public int findShortestSubArray(int[] nums) {
        int[] count = new int[50000];
        int[] first = new int[50000];
        int degree = 0;
        int minLen = nums.length;

        for (int i = 0; i < nums.length; i++) {
            int v = nums[i];
            if (first[v] == 0) {
                first[v] = i + 1;
            }
            int c = ++count[v];
            int len = i - first[v] + 2;
            if (c > degree) {
                degree = c;
                minLen = len;
            } else if (c == degree && len < minLen) {
                minLen = len;
            }
        }
        return minLen;
    }
}
