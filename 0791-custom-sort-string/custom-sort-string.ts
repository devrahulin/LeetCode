function customSortString(order: string, s: string): string {
    const cnt = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }
    let out = '';
    for (let i = 0; i < order.length; i++) {
        const c = order.charCodeAt(i) - 97;
        if (cnt[c] > 0) {
            out += order[i].repeat(cnt[c]);
            cnt[c] = 0;
        }
    }
    for (let c = 0; c < 26; c++) {
        if (cnt[c] > 0) {
            out += String.fromCharCode(97 + c).repeat(cnt[c]);
        }
    }
    return out;
};
