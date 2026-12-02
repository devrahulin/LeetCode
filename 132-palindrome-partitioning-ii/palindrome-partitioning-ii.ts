function minCut(s: string): number {
    const n = s.length;
    const cuts = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) {
        cuts[i] = i - 1;
    }

    for (let center = 0; center < n; center++) {
        let l = center, r = center;
        while (l >= 0 && r < n && s[l] === s[r]) {
            if (cuts[l] + 1 < cuts[r + 1]) {
                cuts[r + 1] = cuts[l] + 1;
            }
            l--;
            r++;
        }
        l = center;
        r = center + 1;
        while (l >= 0 && r < n && s[l] === s[r]) {
            if (cuts[l] + 1 < cuts[r + 1]) {
                cuts[r + 1] = cuts[l] + 1;
            }
            l--;
            r++;
        }
    }

    return cuts[n];
}
