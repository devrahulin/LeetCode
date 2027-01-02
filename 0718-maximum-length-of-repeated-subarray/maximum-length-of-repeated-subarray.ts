function findLength(nums1: number[], nums2: number[]): number {
    if (nums1.length < nums2.length) {
        [nums1, nums2] = [nums2, nums1];
    }
    const m = nums1.length;
    const n = nums2.length;
    const dp = new Int32Array(n + 1);
    let best = 0;

    for (let i = 0; i < m; i++) {
        const x = nums1[i];
        for (let j = n; j >= 1; j--) {
            if (x === nums2[j - 1]) {
                const len = dp[j - 1] + 1;
                dp[j] = len;
                if (len > best) best = len;
            } else {
                dp[j] = 0;
            }
        }
    }
    return best;
};
