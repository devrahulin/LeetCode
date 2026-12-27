class MapSum {
    private map: Map<string, number>;
    private prefixSum: Map<string, number>;

    constructor() {
        this.map = new Map();
        this.prefixSum = new Map();
    }

    insert(key: string, val: number): void {
        const delta = val - (this.map.get(key) ?? 0);
        this.map.set(key, val);
        let p = "";
        for (let i = 0; i < key.length; i++) {
            p += key[i];
            this.prefixSum.set(p, (this.prefixSum.get(p) ?? 0) + delta);
        }
    }

    sum(prefix: string): number {
        return this.prefixSum.get(prefix) ?? 0;
    }
}
