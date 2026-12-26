/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    const on = new Uint8Array(101);
    for (const b of bulbs) {
        on[b] ^= 1;
    }
    const res = [];
    for (let i = 1; i <= 100; i++) {
        if (on[i]) res.push(i);
    }
    return res;
};
