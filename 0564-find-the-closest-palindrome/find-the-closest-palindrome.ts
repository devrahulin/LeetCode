function nearestPalindromic(n: string): string {
    const len = n.length;
    const orig = BigInt(n);
    const ONE = BigInt(1);
    const TEN = BigInt(10);

    const makePal = (prefix: bigint, even: boolean): bigint => {
        const s = prefix.toString();
        const rev = s.slice(0, even ? s.length : s.length - 1).split('').reverse().join('');
        return BigInt(s + rev);
    };

    const cands: bigint[] = [
        TEN ** BigInt(len - 1) - ONE,
        TEN ** BigInt(len) + ONE,
    ];
    const half = Math.floor((len + 1) / 2);
    const prefix = BigInt(n.slice(0, half));
    const even = len % 2 === 0;
    for (const d of [-ONE, BigInt(0), ONE]) {
        const p = prefix + d;
        if (p >= BigInt(0)) cands.push(makePal(p, even));
    }

    let best: bigint | null = null;
    for (const c of cands) {
        if (c === orig) continue;
        const diff = c > orig ? c - orig : orig - c;
        if (best === null) {
            best = c;
        } else {
            const bDiff = best > orig ? best - orig : orig - best;
            if (diff < bDiff || (diff === bDiff && c < best)) {
                best = c;
            }
        }
    }
    return best!.toString();
}
