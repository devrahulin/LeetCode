var hitBricks = function(grid, hits) {
    const m = grid.length, n = grid[0].length;
    const g = grid.map(row => row.slice());
    for (const [r, c] of hits) {
        if (g[r][c] === 1) g[r][c] = 0;
    }

    const total = m * n;
    const parent = new Int32Array(total + 1);
    const size = new Int32Array(total + 1);
    for (let i = 0; i <= total; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        let ra = find(a), rb = find(b);
        if (ra === rb) return;
        if (size[ra] < size[rb]) { const t = ra; ra = rb; rb = t; }
        parent[rb] = ra;
        size[ra] += size[rb];
    };

    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (g[r][c] === 1) {
                const id = r * n + c;
                if (r === 0) union(id, total);
                if (r > 0 && g[r - 1][c] === 1) union(id, (r - 1) * n + c);
                if (c > 0 && g[r][c - 1] === 1) union(id, r * n + c - 1);
            }
        }
    }

    const ans = new Array(hits.length).fill(0);
    for (let i = hits.length - 1; i >= 0; i--) {
        const [r, c] = hits[i];
        if (grid[r][c] === 0) continue;
        const prev = size[find(total)];
        g[r][c] = 1;
        const id = r * n + c;
        if (r === 0) union(id, total);
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && g[nr][nc] === 1) {
                union(id, nr * n + nc);
            }
        }
        const cur = size[find(total)];
        ans[i] = Math.max(0, cur - prev - 1);
    }
    return ans;
};
