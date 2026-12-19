function totalHammingDistance(nums: number[]): number {
    const n = nums.length;
    let total = 0;
    for (let b = 0; b < 31; b++) {
        let ones = 0;
        for (let i = 0; i < n; i++) {
            ones += (nums[i] >>> b) & 1;
        }
        total += ones * (n - ones);
    }
    return total;
}
