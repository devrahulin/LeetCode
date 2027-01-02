var xorGame = function(nums) {
    if (nums.length % 2 === 0) return true;
    let x = 0;
    for (const v of nums) x ^= v;
    return x === 0;
};
