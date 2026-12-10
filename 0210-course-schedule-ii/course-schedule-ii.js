var findOrder = function(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const indeg = new Int32Array(numCourses);
    for (const [a, b] of prerequisites) {
        adj[b].push(a);
        indeg[a]++;
    }
    const q = [];
    for (let i = 0; i < numCourses; i++) {
        if (indeg[i] === 0) q.push(i);
    }
    const order = [];
    for (let head = 0; head < q.length; head++) {
        const u = q[head];
        order.push(u);
        for (const v of adj[u]) {
            if (--indeg[v] === 0) q.push(v);
        }
    }
    return order.length === numCourses ? order : [];
};
