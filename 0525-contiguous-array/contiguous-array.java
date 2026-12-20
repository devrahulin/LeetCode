import java.util.Arrays;

class Solution {
    public int findMaxLength(int[] nums) {
        int n = nums.length;
        int[] first = new int[2 * n + 1];
        Arrays.fill(first, -2);
        first[n] = -1;
        int sum = 0, best = 0;
        for (int i = 0; i < n; i++) {
            sum += nums[i] == 1 ? 1 : -1;
            int idx = sum + n;
            if (first[idx] != -2) {
                int len = i - first[idx];
                if (len > best) best = len;
            } else {
                first[idx] = i;
            }
        }
        return best;
    }
}
