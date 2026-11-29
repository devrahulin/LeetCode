class Solution {
    public int maxPoints(int[][] points) {
        int n = points.length;
        if (n <= 2) return n;

        int max = 2;
        for (int i = 0; i < n; i++) {
            Map<Long, Integer> counts = new HashMap<>();
            int best = 0;
            for (int j = i + 1; j < n; j++) {
                int dx = points[j][0] - points[i][0];
                int dy = points[j][1] - points[i][1];
                int g = gcd(Math.abs(dx), Math.abs(dy));
                dx /= g;
                dy /= g;
                if (dx < 0) {
                    dx = -dx;
                    dy = -dy;
                } else if (dx == 0) {
                    dy = 1;
                }
                long key = (((long) dx) << 32) | (dy & 0xffffffffL);
                int c = counts.getOrDefault(key, 0) + 1;
                counts.put(key, c);
                if (c > best) best = c;
            }
            max = Math.max(max, best + 1);
        }

        return max;
    }

    private int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
}
