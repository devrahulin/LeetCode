function networkDelayTime(times: number[][], n: number, k: number): number {
    const INF = 1e9;
    const dist = new Int32Array(n + 1).fill(INF);
    dist[k] = 0;

    for (let i = 0; i < n - 1; i++) {
        let changed = false;
        for (const [u, v, w] of times) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                changed = true;
            }
        }
        if (!changed) break;
    }

    let best = 0;
    for (let i = 1; i <= n; i++) {
        if (dist[i] === INF) return -1;
        if (dist[i] > best) best = dist[i];
    }
    return best;
};
