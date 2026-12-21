/**
 * @param {number} n
 * @return {number}
 */
var nextGreaterElement = function(n) {
    const d = String(n).split('');
    let i = d.length - 2;
    while (i >= 0 && d[i] >= d[i + 1]) i--;
    if (i < 0) return -1;
    let j = d.length - 1;
    while (d[j] <= d[i]) j--;
    [d[i], d[j]] = [d[j], d[i]];
    let l = i + 1, r = d.length - 1;
    while (l < r) {
        [d[l], d[r]] = [d[r], d[l]];
        l++;
        r--;
    }
    const ans = Number(d.join(''));
    return ans <= 2147483647 ? ans : -1;
};
