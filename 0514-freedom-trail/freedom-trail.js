/**
 * @param {string} ring
 * @param {string} key
 * @return {number}
 */
var findRotateSteps = function(ring, key) {
    const n = ring.length;
    const pos = Array.from({ length: 26 }, () => []);
    for (let i = 0; i < n; i++) {
        pos[ring.charCodeAt(i) - 97].push(i);
    }

    let dp = new Array(n).fill(Infinity);
    dp[0] = 0;
    let prevPos = [0];

    for (let k = 0; k < key.length; k++) {
        const curPos = pos[key.charCodeAt(k) - 97];
        const next = new Array(n).fill(Infinity);
        for (const cur of curPos) {
            for (const prev of prevPos) {
                const diff = Math.abs(cur - prev);
                const cost = dp[prev] + Math.min(diff, n - diff) + 1;
                if (cost < next[cur]) next[cur] = cost;
            }
        }
        dp = next;
        prevPos = curPos;
    }

    let ans = Infinity;
    for (const p of prevPos) {
        if (dp[p] < ans) ans = dp[p];
    }
    return ans;
};
