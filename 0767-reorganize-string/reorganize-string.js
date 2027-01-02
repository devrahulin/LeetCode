var reorganizeString = function(s) {
    const n = s.length;
    const cnt = new Int32Array(26);
    let maxChar = 0;
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        cnt[c]++;
        if (cnt[c] > cnt[maxChar]) maxChar = c;
    }
    if (cnt[maxChar] > Math.ceil(n / 2)) return '';

    const res = new Array(n);
    let idx = 0;
    while (cnt[maxChar] > 0) {
        res[idx] = String.fromCharCode(97 + maxChar);
        idx += 2;
        cnt[maxChar]--;
    }
    for (let c = 0; c < 26; c++) {
        while (cnt[c] > 0) {
            if (idx >= n) idx = 1;
            res[idx] = String.fromCharCode(97 + c);
            idx += 2;
            cnt[c]--;
        }
    }
    return res.join('');
};
