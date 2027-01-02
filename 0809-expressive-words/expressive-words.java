class Solution {
    private boolean isStretchy(String s, String w) {
        int i = 0, j = 0, n = s.length(), m = w.length();
        while (i < n && j < m) {
            if (s.charAt(i) != w.charAt(j)) return false;
            int i2 = i;
            while (i2 < n && s.charAt(i2) == s.charAt(i)) i2++;
            int j2 = j;
            while (j2 < m && w.charAt(j2) == w.charAt(j)) j2++;
            int c1 = i2 - i, c2 = j2 - j;
            if (c1 < c2 || (c1 > c2 && c1 < 3)) return false;
            i = i2;
            j = j2;
        }
        return i == n && j == m;
    }

    public int expressiveWords(String s, String[] words) {
        int ans = 0;
        for (String w : words) {
            if (isStretchy(s, w)) ans++;
        }
        return ans;
    }
}
