var deleteAndEarn = function(nums) {
    let maxVal = 0;
    for (const x of nums) if (x > maxVal) maxVal = x;
    const points = new Int32Array(maxVal + 1);
    for (const x of nums) points[x] += x;

    let take = 0, skip = 0;
    for (let v = 1; v <= maxVal; v++) {
        const nextTake = skip + points[v];
        const nextSkip = Math.max(skip, take);
        take = nextTake;
        skip = nextSkip;
    }
    return Math.max(take, skip);
};
