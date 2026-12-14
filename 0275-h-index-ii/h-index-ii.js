var hIndex = function(citations) {
    const n = citations.length;
    let l = 0, r = n - 1;
    while (l <= r) {
        const mid = (l + r) >> 1;
        if (citations[mid] >= n - mid) {
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    return n - l;
};
