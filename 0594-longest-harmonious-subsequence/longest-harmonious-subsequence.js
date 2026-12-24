/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function(nums) {
    const freq = new Map();
    for (const x of nums) {
        freq.set(x, (freq.get(x) || 0) + 1);
    }
    let best = 0;
    for (const [x, c] of freq) {
        if (freq.has(x + 1)) {
            const len = c + freq.get(x + 1);
            if (len > best) best = len;
        }
    }
    return best;
};
