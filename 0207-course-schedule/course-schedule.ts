function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    const adj: number[][] = Array.from({ length: numCourses }, () => []);
    const indeg = new Int32Array(numCourses);
    for (const [a, b] of prerequisites) {
        adj[b].push(a);
        indeg[a]++;
    }
    const q: number[] = [];
    for (let i = 0; i < numCourses; i++) {
        if (indeg[i] === 0) q.push(i);
    }
    let seen = 0;
    for (let head = 0; head < q.length; head++) {
        const u = q[head];
        seen++;
        for (const v of adj[u]) {
            if (--indeg[v] === 0) q.push(v);
        }
    }
    return seen === numCourses;
}
