var superPow = function(a, b) {
    const MOD = 1337;
    const modPow = (x, e) => {
        x %= MOD;
        let res = 1;
        while (e > 0) {
            if (e & 1) res = (res * x) % MOD;
            x = (x * x) % MOD;
            e >>= 1;
        }
        return res;
    };
    let ans = 1;
    for (const d of b) {
        ans = (modPow(ans, 10) * modPow(a, d)) % MOD;
    }
    return ans;
};
