var RangeModule = function() {
    this.intervals = [];
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {void}
 */
RangeModule.prototype.addRange = function(left, right) {
    const arr = this.intervals;
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid][1] >= left) hi = mid;
        else lo = mid + 1;
    }
    const i = lo;

    lo = i;
    hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid][0] > right) hi = mid;
        else lo = mid + 1;
    }
    const j = lo;

    if (i < j) {
        left = Math.min(left, arr[i][0]);
        right = Math.max(right, arr[j - 1][1]);
    }
    arr.splice(i, j - i, [left, right]);
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {boolean}
 */
RangeModule.prototype.queryRange = function(left, right) {
    const arr = this.intervals;
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid][0] > left) hi = mid;
        else lo = mid + 1;
    }
    const idx = lo - 1;
    return idx >= 0 && arr[idx][1] >= right;
};

/** 
 * @param {number} left 
 * @param {number} right
 * @return {void}
 */
RangeModule.prototype.removeRange = function(left, right) {
    const arr = this.intervals;
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid][1] > left) hi = mid;
        else lo = mid + 1;
    }
    const i = lo;

    lo = i;
    hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid][0] >= right) hi = mid;
        else lo = mid + 1;
    }
    const j = lo;

    if (i < j) {
        const rep = [];
        if (arr[i][0] < left) rep.push([arr[i][0], left]);
        if (arr[j - 1][1] > right) rep.push([right, arr[j - 1][1]]);
        arr.splice(i, j - i, ...rep);
    }
};
