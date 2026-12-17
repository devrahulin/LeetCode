var thirdMax = function(nums) {
    let m1 = -Infinity, m2 = -Infinity, m3 = -Infinity;
    for (const x of nums) {
        if (x === m1 || x === m2 || x === m3) continue;
        if (x > m1) {
            m3 = m2;
            m2 = m1;
            m1 = x;
        } else if (x > m2) {
            m3 = m2;
            m2 = x;
        } else if (x > m3) {
            m3 = x;
        }
    }
    return m3 === -Infinity ? m1 : m3;
};
