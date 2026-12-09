var countPrimes = function(n) {
    if (n <= 2) return 0;
    const isComp = new Uint8Array(n);
    let count = n - 2;
    for (let i = 2; i * i < n; i++) {
        if (!isComp[i]) {
            for (let j = i * i; j < n; j += i) {
                if (!isComp[j]) {
                    isComp[j] = 1;
                    count--;
                }
            }
        }
    }
    return count;
};
