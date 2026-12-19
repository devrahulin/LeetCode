/**
 * @param {number[]} houses
 * @param {number[]} heaters
 * @return {number}
 */
var findRadius = function(houses, heaters) {
    houses.sort((a, b) => a - b);
    heaters.sort((a, b) => a - b);
    let j = 0, res = 0;
    for (const h of houses) {
        while (j + 1 < heaters.length && Math.abs(heaters[j + 1] - h) <= Math.abs(heaters[j] - h)) {
            j++;
        }
        const d = Math.abs(heaters[j] - h);
        if (d > res) res = d;
    }
    return res;
};
