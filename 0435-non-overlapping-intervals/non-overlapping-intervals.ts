function eraseOverlapIntervals(intervals: number[][]): number {
    intervals.sort((a, b) => a[1] - b[1]);
    let end = -Infinity;
    let removed = 0;
    for (const [s, e] of intervals) {
        if (s >= end) {
            end = e;
        } else {
            removed++;
        }
    }
    return removed;
}
