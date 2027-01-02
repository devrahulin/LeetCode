function isBipartite(graph: number[][]): boolean {
    const n = graph.length;
    const color = new Int8Array(n);
    const queue: number[] = [];

    for (let i = 0; i < n; i++) {
        if (color[i] !== 0) continue;
        color[i] = 1;
        queue.length = 0;
        queue.push(i);
        let head = 0;
        while (head < queue.length) {
            const u = queue[head++];
            const nextColor = -color[u];
            for (const v of graph[u]) {
                if (color[v] === 0) {
                    color[v] = nextColor;
                    queue.push(v);
                } else if (color[v] !== nextColor) {
                    return false;
                }
            }
        }
    }
    return true;
};
