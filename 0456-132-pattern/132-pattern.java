import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public boolean find132pattern(int[] nums) {
        int third = Integer.MIN_VALUE;
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = nums.length - 1; i >= 0; i--) {
            if (nums[i] < third) return true;
            while (!st.isEmpty() && st.peek() < nums[i]) {
                third = st.pop();
            }
            st.push(nums[i]);
        }
        return false;
    }
}
