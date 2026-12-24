import java.util.Arrays;

class Solution {
    private int dist(int[] a, int[] b) {
        int dx = a[0] - b[0];
        int dy = a[1] - b[1];
        return dx * dx + dy * dy;
    }

    public boolean validSquare(int[] p1, int[] p2, int[] p3, int[] p4) {
        int[] d = {
            dist(p1, p2), dist(p1, p3), dist(p1, p4),
            dist(p2, p3), dist(p2, p4), dist(p3, p4)
        };
        Arrays.sort(d);
        return d[0] > 0 && d[0] == d[1] && d[1] == d[2] && d[2] == d[3]
            && d[4] == d[5] && d[4] == 2 * d[0];
    }
}
