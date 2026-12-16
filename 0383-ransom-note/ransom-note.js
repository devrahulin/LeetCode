var canConstruct = function(ransomNote, magazine) {
    const cnt = new Int32Array(26);
    for (let i = 0; i < magazine.length; i++) {
        cnt[magazine.charCodeAt(i) - 97]++;
    }
    for (let i = 0; i < ransomNote.length; i++) {
        if (--cnt[ransomNote.charCodeAt(i) - 97] < 0) return false;
    }
    return true;
};
