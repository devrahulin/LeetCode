import java.util.Random;

class Solution {
    private final int[][] rects;
    private final int[] prefix;
    private final int total;
    private final Random rand;

    public Solution(int[][] rects) {
        this.rects = rects;
        this.prefix = new int[rects.length];
        this.rand = new Random();
        int sum = 0;
        for (int i = 0; i < rects.length; i++) {
            int[] r = rects[i];
            sum += (r[2] - r[0] + 1) * (r[3] - r[1] + 1);
            prefix[i] = sum;
        }
        this.total = sum;
    }

    public int[] pick() {
        int target = rand.nextInt(total) + 1;
        int lo = 0, hi = prefix.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (prefix[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        int prev = lo == 0 ? 0 : prefix[lo - 1];
        int offset = target - prev - 1;
        int[] r = rects[lo];
        int width = r[2] - r[0] + 1;
        return new int[]{r[0] + offset % width, r[1] + offset / width};
    }
}
