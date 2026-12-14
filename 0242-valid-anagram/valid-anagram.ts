function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const cnt = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        cnt[s.charCodeAt(i) - 97]++;
        cnt[t.charCodeAt(i) - 97]--;
    }
    for (let i = 0; i < 26; i++) {
        if (cnt[i] !== 0) return false;
    }
    return true;
}
