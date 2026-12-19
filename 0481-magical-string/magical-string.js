/**
 * @param {number} n
 * @return {number}
 */
var magicalString = function(n) {
    if (n <= 0) return 0;
    if (n <= 3) return 1;
    const s = new Uint8Array(n + 2);
    s[0] = 1;
    s[1] = 2;
    s[2] = 2;
    let head = 2, tail = 3, num = 1, ones = 1;
    while (tail < n) {
        for (let i = 0; i < s[head]; i++) {
            s[tail] = num;
            if (num === 1 && tail < n) ones++;
            tail++;
        }
        num ^= 3;
        head++;
    }
    return ones;
};
