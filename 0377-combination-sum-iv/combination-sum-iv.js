var combinationSum4 = function(nums, target) {
    const dp = new Array(target + 1).fill(0);
    dp[0] = 1;
    for (let t = 1; t <= target; t++) {
        for (const x of nums) {
            if (x <= t) dp[t] += dp[t - x];
        }
    }
    return dp[target];
};
