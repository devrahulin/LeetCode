var minMutation = function(startGene, endGene, bank) {
    const bankSet = new Set(bank);
    if (!bankSet.has(endGene)) return -1;
    const q = [[startGene, 0]];
    const vis = new Set([startGene]);
    const chars = ['A', 'C', 'G', 'T'];
    for (let head = 0; head < q.length; head++) {
        const [cur, steps] = q[head];
        if (cur === endGene) return steps;
        for (let i = 0; i < 8; i++) {
            for (const ch of chars) {
                if (ch === cur[i]) continue;
                const nxt = cur.slice(0, i) + ch + cur.slice(i + 1);
                if (bankSet.has(nxt) && !vis.has(nxt)) {
                    vis.add(nxt);
                    q.push([nxt, steps + 1]);
                }
            }
        }
    }
    return -1;
};
