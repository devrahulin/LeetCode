import java.util.HashMap;
import java.util.Map;
import java.util.Random;

class Solution {
    private final int m, n;
    private int total;
    private final Map<Integer, Integer> map;
    private final Random rand;

    public Solution(int m, int n) {
        this.m = m;
        this.n = n;
        this.total = m * n;
        this.map = new HashMap<>();
        this.rand = new Random();
    }

    public int[] flip() {
        int r = rand.nextInt(total--);
        int x = map.getOrDefault(r, r);
        map.put(r, map.getOrDefault(total, total));
        return new int[]{x / n, x % n};
    }

    public void reset() {
        map.clear();
        total = m * n;
    }
}
