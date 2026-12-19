function smallestGoodBase(n: string): string {
    const N = BigInt(n);
    const ZERO = BigInt(0);
    const ONE = BigInt(1);
    const TWO = BigInt(2);

    const compare = (k: bigint, m: number): number => {
        let sum = ONE;
        let cur = ONE;
        const limit = N / k;
        for (let i = 1; i <= m; i++) {
            if (cur > limit) return 1;
            cur *= k;
            sum += cur;
            if (sum > N) return 1;
        }
        return sum < N ? -1 : 0;
    };

    for (let m = 60; m >= 2; m--) {
        let lo = TWO;
        let hi = N - ONE;
        while (lo <= hi) {
            const mid = (lo + hi) / TWO;
            const cmp = compare(mid, m);
            if (cmp === 0) return mid.toString();
            if (cmp < 0) lo = mid + ONE;
            else hi = mid - ONE;
        }
    }
    return (N - ONE).toString();
}
