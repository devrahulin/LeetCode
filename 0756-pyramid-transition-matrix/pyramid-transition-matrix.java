class Solution {
    private final Map<String, List<Character>> map = new HashMap<>();
    private final Set<String> bad = new HashSet<>();

    public boolean pyramidTransition(String bottom, List<String> allowed) {
        for (String s : allowed) {
            String key = s.substring(0, 2);
            map.computeIfAbsent(key, k -> new ArrayList<>()).add(s.charAt(2));
        }
        return solve(bottom);
    }

    private boolean solve(String row) {
        if (row.length() == 1) return true;
        if (bad.contains(row)) return false;
        if (build(row, 0, new StringBuilder())) return true;
        bad.add(row);
        return false;
    }

    private boolean build(String row, int idx, StringBuilder next) {
        if (idx == row.length() - 1) {
            return solve(next.toString());
        }
        String key = row.substring(idx, idx + 2);
        List<Character> choices = map.get(key);
        if (choices == null) return false;
        for (char c : choices) {
            next.append(c);
            if (build(row, idx + 1, next)) return true;
            next.deleteCharAt(next.length() - 1);
        }
        return false;
    }
}
