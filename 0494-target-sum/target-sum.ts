function findTargetSumWays(nums: number[], target: number): number {
    let total = 0;
    for (const x of nums) total += x;
    if (Math.abs(target) > total || (total + target) % 2 !== 0) return 0;
    const sub = (total + target) / 2;
    const dp = new Array<number>(sub + 1).fill(0);
    dp[0] = 1;
    for (const x of nums) {
        for (let s = sub; s >= x; s--) {
            dp[s] += dp[s - x];
        }
    }
    return dp[sub];
}
