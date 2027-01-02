class Solution {
    private int[] state;

    private boolean isSafe(int u, int[][] graph) {
        if (state[u] != 0) return state[u] == 2;
        state[u] = 1;
        for (int v : graph[u]) {
            if (!isSafe(v, graph)) return false;
        }
        state[u] = 2;
        return true;
    }

    public List<Integer> eventualSafeNodes(int[][] graph) {
        int n = graph.length;
        state = new int[n];
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (isSafe(i, graph)) res.add(i);
        }
        return res;
    }
}
