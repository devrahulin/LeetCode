/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findDiagonalOrder = function(mat) {
    const m = mat.length, n = mat[0].length;
    const res = [];
    for (let d = 0; d < m + n - 1; d++) {
        if (d % 2 === 0) {
            let r = Math.min(d, m - 1);
            let c = d - r;
            while (r >= 0 && c < n) {
                res.push(mat[r][c]);
                r--;
                c++;
            }
        } else {
            let c = Math.min(d, n - 1);
            let r = d - c;
            while (c >= 0 && r < m) {
                res.push(mat[r][c]);
                r++;
                c--;
            }
        }
    }
    return res;
};
