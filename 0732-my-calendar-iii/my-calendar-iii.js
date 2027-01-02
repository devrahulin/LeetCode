var MyCalendarThree = function() {
    this.diff = new Map();
};

MyCalendarThree.prototype.book = function(startTime, endTime) {
    this.diff.set(startTime, (this.diff.get(startTime) || 0) + 1);
    this.diff.set(endTime, (this.diff.get(endTime) || 0) - 1);
    const keys = Array.from(this.diff.keys()).sort((a, b) => a - b);
    let cur = 0, best = 0;
    for (const k of keys) {
        cur += this.diff.get(k);
        if (cur > best) best = cur;
    }
    return best;
};
