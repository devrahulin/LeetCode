var maxRotateFunction = function(nums) {
    const n = nums.length;
    let sum = 0, f = 0;
    for (let i = 0; i < n; i++) {
        sum += nums[i];
        f += i * nums[i];
    }
    let ans = f;
    for (let k = 1; k < n; k++) {
        f = f + sum - n * nums[n - k];
        if (f > ans) ans = f;
    }
    return ans;
};
