var findMinHeightTrees = function(n, edges) {
    if (n === 1) return [0];
    const adj = Array.from({ length: n }, () => []);
    const deg = new Int32Array(n);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
        deg[u]++;
        deg[v]++;
    }
    let leaves = [];
    for (let i = 0; i < n; i++) {
        if (deg[i] === 1) leaves.push(i);
    }
    let rem = n;
    while (rem > 2) {
        rem -= leaves.length;
        const nextLeaves = [];
        for (const u of leaves) {
            for (const v of adj[u]) {
                if (--deg[v] === 1) nextLeaves.push(v);
            }
        }
        leaves = nextLeaves;
    }
    return leaves;
};
