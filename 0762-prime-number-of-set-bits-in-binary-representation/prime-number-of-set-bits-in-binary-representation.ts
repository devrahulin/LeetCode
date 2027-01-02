function countPrimeSetBits(left: number, right: number): number {
    const primeMask = 665772;
    let ans = 0;
    for (let x = left; x <= right; x++) {
        let bits = 0;
        let v = x;
        while (v > 0) {
            v &= v - 1;
            bits++;
        }
        if ((primeMask >> bits) & 1) ans++;
    }
    return ans;
};
