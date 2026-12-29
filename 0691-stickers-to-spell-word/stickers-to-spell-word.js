/**
 * @param {string[]} stickers
 * @param {string} target
 * @return {number}
 */
var minStickers = function(stickers, target) {
    const m = target.length;
    const targetCodes = new Int32Array(m);
    const inTarget = new Uint8Array(26);
    for (let i = 0; i < m; i++) {
        const c = target.charCodeAt(i) - 97;
        targetCodes[i] = c;
        inTarget[c] = 1;
    }

    const stickerCounts = [];
    for (const s of stickers) {
        const cnt = new Int32Array(26);
        let useful = false;
        for (let i = 0; i < s.length; i++) {
            const c = s.charCodeAt(i) - 97;
            if (inTarget[c]) {
                cnt[c]++;
                useful = true;
            }
        }
        if (useful) stickerCounts.push(cnt);
    }

    const memo = new Int32Array(1 << m);
    memo.fill(-2);
    memo[0] = 0;
    const used = new Int32Array(26);

    function dfs(mask) {
        if (memo[mask] !== -2) return memo[mask];
        let first = 0;
        while (((mask >> first) & 1) === 0) first++;
        const firstChar = targetCodes[first];

        let best = Infinity;
        for (let s = 0; s < stickerCounts.length; s++) {
            const cnt = stickerCounts[s];
            if (cnt[firstChar] === 0) continue;

            used.fill(0);
            let nmask = mask;
            for (let i = first; i < m; i++) {
                if ((nmask >> i) & 1) {
                    const c = targetCodes[i];
                    if (used[c] < cnt[c]) {
                        used[c]++;
                        nmask ^= (1 << i);
                    }
                }
            }

            const sub = dfs(nmask);
            if (sub !== -1 && sub + 1 < best) {
                best = sub + 1;
            }
        }

        memo[mask] = best === Infinity ? -1 : best;
        return memo[mask];
    }

    return dfs((1 << m) - 1);
};
