import java.util.HashMap;
import java.util.Map;

class Solution {
    public int getMaxRepetitions(String s1, int n1, String s2, int n2) {
        int m = s1.length(), p = s2.length();
        int j = 0, cnt = 0;
        Map<Integer, int[]> seen = new HashMap<>();
        boolean jumped = false;

        for (int i = 0; i < n1; i++) {
            for (int k = 0; k < m; k++) {
                if (s1.charAt(k) == s2.charAt(j)) {
                    j++;
                    if (j == p) {
                        j = 0;
                        cnt++;
                    }
                }
            }
            if (!jumped) {
                if (seen.containsKey(j)) {
                    int[] prev = seen.get(j);
                    int cycleLen = i - prev[0];
                    int cycleCnt = cnt - prev[1];
                    int loops = (n1 - 1 - i) / cycleLen;
                    cnt += loops * cycleCnt;
                    i += loops * cycleLen;
                    jumped = true;
                } else {
                    seen.put(j, new int[]{i, cnt});
                }
            }
        }
        return cnt / n2;
    }
}
