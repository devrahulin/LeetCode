class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        const int INF = 1e9;
        vector<int> dist(n, INF);
        dist[src] = 0;
        for (int i = 0; i <= k; ++i) {
            vector<int> ndist = dist;
            bool changed = false;
            for (const auto& f : flights) {
                int u = f[0], v = f[1], w = f[2];
                if (dist[u] < INF && dist[u] + w < ndist[v]) {
                    ndist[v] = dist[u] + w;
                    changed = true;
                }
            }
            dist = move(ndist);
            if (!changed) break;
        }
        return dist[dst] == INF ? -1 : dist[dst];
    }
};
