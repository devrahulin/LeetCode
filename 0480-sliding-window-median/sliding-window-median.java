import java.util.HashMap;
import java.util.Map;
import java.util.PriorityQueue;

class Solution {
    private PriorityQueue<Integer> small;
    private PriorityQueue<Integer> large;
    private Map<Integer, Integer> delayed;
    private int smallSize, largeSize;

    public double[] medianSlidingWindow(int[] nums, int k) {
        small = new PriorityQueue<>((a, b) -> Integer.compare(b, a));
        large = new PriorityQueue<>(Integer::compare);
        delayed = new HashMap<>();
        smallSize = 0;
        largeSize = 0;

        int n = nums.length;
        double[] res = new double[n - k + 1];

        for (int i = 0; i < k; i++) {
            add(nums[i]);
        }
        res[0] = getMedian(k);

        for (int i = k; i < n; i++) {
            add(nums[i]);
            remove(nums[i - k]);
            res[i - k + 1] = getMedian(k);
        }
        return res;
    }

    private void add(int num) {
        if (small.isEmpty() || num <= small.peek()) {
            small.offer(num);
            smallSize++;
        } else {
            large.offer(num);
            largeSize++;
        }
        balance();
    }

    private void remove(int num) {
        delayed.merge(num, 1, Integer::sum);
        if (num <= small.peek()) {
            smallSize--;
            if (num == small.peek()) prune(small);
        } else {
            largeSize--;
            if (!large.isEmpty() && num == large.peek()) prune(large);
        }
        balance();
    }

    private void balance() {
        if (smallSize > largeSize + 1) {
            large.offer(small.poll());
            smallSize--;
            largeSize++;
            prune(small);
        } else if (smallSize < largeSize) {
            small.offer(large.poll());
            smallSize++;
            largeSize--;
            prune(large);
        }
    }

    private void prune(PriorityQueue<Integer> heap) {
        while (!heap.isEmpty()) {
            int top = heap.peek();
            int cnt = delayed.getOrDefault(top, 0);
            if (cnt == 0) break;
            if (cnt == 1) delayed.remove(top);
            else delayed.put(top, cnt - 1);
            heap.poll();
        }
    }

    private double getMedian(int k) {
        if ((k & 1) == 1) {
            return (double) small.peek();
        }
        return ((double) small.peek() + (double) large.peek()) / 2.0;
    }
}
