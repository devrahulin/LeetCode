/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var constructArray = function(n, k) {
    const res = [];
    let l = 1, r = k + 1;
    while (l <= r) {
        res.push(l++);
        if (l <= r) res.push(r--);
    }
    for (let i = k + 2; i <= n; i++) {
        res.push(i);
    }
    return res;
};
