function openLock(deadends: string[], target: string): number {
    const dead = new Set(deadends);
    if (dead.has('0000')) return -1;
    if (target === '0000') return 0;

    const visited = new Set<string>(['0000']);
    const queue: string[] = ['0000'];
    let head = 0;
    let steps = 0;

    while (head < queue.length) {
        steps++;
        const levelSize = queue.length - head;
        for (let s = 0; s < levelSize; s++) {
            const cur = queue[head++];
            for (let i = 0; i < 4; i++) {
                const d = cur.charCodeAt(i) - 48;
                const up = cur.slice(0, i) + ((d + 1) % 10) + cur.slice(i + 1);
                const dn = cur.slice(0, i) + ((d + 9) % 10) + cur.slice(i + 1);
                for (const nxt of [up, dn]) {
                    if (nxt === target) return steps;
                    if (!dead.has(nxt) && !visited.has(nxt)) {
                        visited.add(nxt);
                        queue.push(nxt);
                    }
                }
            }
        }
    }
    return -1;
};
