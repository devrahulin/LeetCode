function kthGrammar(n: number, k: number): number {
    let x = k - 1;
    let parity = 0;
    while (x > 0) {
        x &= x - 1;
        parity ^= 1;
    }
    return parity;
};
