/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var canPartitionKSubsets = function(nums, k) {
    let total = 0;
    for (const x of nums) total += x;
    if (total % k !== 0) return false;

    const target = total / k;
    nums.sort((a, b) => a - b);
    const n = nums.length;
    if (nums[n - 1] > target) return false;

    const full = 1 << n;
    const dp = new Int32Array(full);
    dp.fill(-1);
    dp[0] = 0;

    for (let mask = 0; mask < full; mask++) {
        const cur = dp[mask];
        if (cur === -1) continue;
        for (let i = 0; i < n; i++) {
            if ((mask >> i) & 1) continue;
            const nxt = cur + nums[i];
            if (nxt > target) break;
            dp[mask | (1 << i)] = nxt === target ? 0 : nxt;
        }
    }

    return dp[full - 1] === 0;
};
