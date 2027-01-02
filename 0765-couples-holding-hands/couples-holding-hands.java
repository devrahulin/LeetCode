class Solution {
    private int[] parent;

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public int minSwapsCouples(int[] row) {
        int m = row.length / 2;
        parent = new int[m];
        for (int i = 0; i < m; i++) parent[i] = i;

        int swaps = 0;
        for (int i = 0; i < row.length; i += 2) {
            int a = find(row[i] / 2);
            int b = find(row[i + 1] / 2);
            if (a != b) {
                parent[b] = a;
                swaps++;
            }
        }
        return swaps;
    }
}
