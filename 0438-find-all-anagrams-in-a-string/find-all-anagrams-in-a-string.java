class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        List<Integer> res = new ArrayList<>();
        if (s.length() < p.length()) return res;
        int[] cnt = new int[26];
        for (int i = 0; i < p.length(); i++) {
            cnt[p.charAt(i) - 'a']++;
            cnt[s.charAt(i) - 'a']--;
        }
        int diff = 0;
        for (int c : cnt) if (c != 0) diff++;
        if (diff == 0) res.add(0);
        for (int i = p.length(); i < s.length(); i++) {
            int add = s.charAt(i) - 'a';
            int rem = s.charAt(i - p.length()) - 'a';
            if (cnt[add] == 0) diff++;
            cnt[add]--;
            if (cnt[add] == 0) diff--;
            if (cnt[rem] == 0) diff++;
            cnt[rem]++;
            if (cnt[rem] == 0) diff--;
            if (diff == 0) res.add(i - p.length() + 1);
        }
        return res;
    }
}
