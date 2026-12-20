/**
 * @param {number} n
 * @return {number}
 */
var countArrangement = function(n) {
    const memo = new Int32Array(1 << n).fill(-1);
    const dfs = (pos, mask) => {
        if (pos === 0) return 1;
        if (memo[mask] !== -1) return memo[mask];
        let ways = 0;
        for (let num = 1; num <= n; num++) {
            const bit = 1 << (num - 1);
            if ((mask & bit) === 0 && (num % pos === 0 || pos % num === 0)) {
                ways += dfs(pos - 1, mask | bit);
            }
        }
        memo[mask] = ways;
        return ways;
    };
    return dfs(n, 0);
};
