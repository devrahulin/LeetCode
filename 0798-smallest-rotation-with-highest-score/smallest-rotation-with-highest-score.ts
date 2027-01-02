function bestRotation(nums: number[]): number {
    const n = nums.length;
    const diff = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const bad = (i - nums[i] + 1 + n) % n;
        diff[bad]--;
        diff[(i + 1) % n]++;
    }
    let bestK = 0, bestScore = -1e9, cur = 0;
    for (let k = 0; k < n; k++) {
        cur += diff[k];
        if (cur > bestScore) {
            bestScore = cur;
            bestK = k;
        }
    }
    return bestK;
};
