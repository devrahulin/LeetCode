class Solution {
    private m: number;
    private remap: Map<number, number>;

    constructor(n: number, blacklist: number[]) {
        this.m = n - blacklist.length;
        this.remap = new Map<number, number>();
        const black = new Set<number>(blacklist);

        let w = this.m;
        for (const b of blacklist) {
            if (b < this.m) {
                while (black.has(w)) {
                    w++;
                }
                this.remap.set(b, w);
                w++;
            }
        }
    }

    pick(): number {
        const r = Math.floor(Math.random() * this.m);
        const mapped = this.remap.get(r);
        return mapped !== undefined ? mapped : r;
    }
}
