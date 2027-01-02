var shortestCompletingWord = function(licensePlate, words) {
    const need = new Int32Array(26);
    for (let i = 0; i < licensePlate.length; i++) {
        const code = licensePlate.charCodeAt(i);
        if (code >= 65 && code <= 90) need[code - 65]++;
        else if (code >= 97 && code <= 122) need[code - 97]++;
    }

    let best = null;
    for (const w of words) {
        if (best !== null && w.length >= best.length) continue;
        const cnt = new Int32Array(26);
        for (let i = 0; i < w.length; i++) {
            cnt[w.charCodeAt(i) - 97]++;
        }
        let ok = true;
        for (let c = 0; c < 26; c++) {
            if (cnt[c] < need[c]) {
                ok = false;
                break;
            }
        }
        if (ok) best = w;
    }
    return best;
};
