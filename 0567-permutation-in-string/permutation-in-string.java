class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int n1 = s1.length(), n2 = s2.length();
        if (n1 > n2) return false;
        int[] cnt = new int[26];
        for (int i = 0; i < n1; i++) {
            cnt[s1.charAt(i) - 'a']++;
            cnt[s2.charAt(i) - 'a']--;
        }
        int zeros = 0;
        for (int c : cnt) if (c == 0) zeros++;
        if (zeros == 26) return true;
        for (int i = n1; i < n2; i++) {
            int in = s2.charAt(i) - 'a';
            int out = s2.charAt(i - n1) - 'a';
            if (in != out) {
                if (cnt[in] == 0) zeros--;
                cnt[in]--;
                if (cnt[in] == 0) zeros++;

                if (cnt[out] == 0) zeros--;
                cnt[out]++;
                if (cnt[out] == 0) zeros++;
            }
            if (zeros == 26) return true;
        }
        return false;
    }
}
