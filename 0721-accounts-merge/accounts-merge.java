class Solution {
    private final Map<String, String> parent = new HashMap<>();

    private String find(String x) {
        String p = parent.get(x);
        if (!p.equals(x)) {
            p = find(p);
            parent.put(x, p);
        }
        return p;
    }

    private void union(String a, String b) {
        String ra = find(a), rb = find(b);
        if (!ra.equals(rb)) {
            parent.put(rb, ra);
        }
    }

    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        Map<String, String> owner = new HashMap<>();
        for (List<String> acc : accounts) {
            String name = acc.get(0);
            for (int i = 1; i < acc.size(); i++) {
                String email = acc.get(i);
                parent.putIfAbsent(email, email);
                owner.put(email, name);
            }
            String first = acc.get(1);
            for (int i = 2; i < acc.size(); i++) {
                union(first, acc.get(i));
            }
        }

        Map<String, TreeSet<String>> groups = new HashMap<>();
        for (String email : parent.keySet()) {
            String root = find(email);
            groups.computeIfAbsent(root, k -> new TreeSet<>()).add(email);
        }

        List<List<String>> res = new ArrayList<>(groups.size());
        for (Map.Entry<String, TreeSet<String>> e : groups.entrySet()) {
            List<String> merged = new ArrayList<>(e.getValue().size() + 1);
            merged.add(owner.get(e.getKey()));
            merged.addAll(e.getValue());
            res.add(merged);
        }
        return res;
    }
}
