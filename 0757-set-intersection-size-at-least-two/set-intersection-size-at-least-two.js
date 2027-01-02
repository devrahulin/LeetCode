var intersectionSizeTwo = function(intervals) {
    intervals.sort((x, y) => x[1] !== y[1] ? x[1] - y[1] : y[0] - x[0]);
    let a = -1, b = -1, ans = 0;
    for (const [s, e] of intervals) {
        if (s <= a) {
            continue;
        } else if (s <= b) {
            a = b;
            b = e;
            ans += 1;
        } else {
            a = e - 1;
            b = e;
            ans += 2;
        }
    }
    return ans;
};
