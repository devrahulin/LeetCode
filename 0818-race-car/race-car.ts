function racecar(target: number): number {
    const dp = new Int32Array(target + 1);
    for (let t = 1; t <= target; t++) {
        let k = 32 - Math.clz32(t);
        if ((1 << k) - 1 === t) {
            dp[t] = k;
            continue;
        }
        dp[t] = dp[(1 << k) - 1 - t] + k + 1;
        for (let m = 0; m < k - 1; m++) {
            const dist = (1 << (k - 1)) - (1 << m);
            const cand = dp[t - dist] + (k - 1) + m + 2;
            if (cand < dp[t]) dp[t] = cand;
        }
    }
    return dp[target];
};
