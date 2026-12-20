import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;

class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            int val = nums[i % n];
            while (!st.isEmpty() && nums[st.peek()] < val) {
                res[st.pop()] = val;
            }
            if (i < n) st.push(i);
        }
        return res;
    }
}
