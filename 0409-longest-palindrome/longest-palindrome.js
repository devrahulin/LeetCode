var longestPalindrome = function(s) {
    const cnt = new Map();
    for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1);
    let ans = 0, hasOdd = false;
    for (const v of cnt.values()) {
        ans += v & ~1;
        if (v & 1) hasOdd = true;
    }
    return ans + (hasOdd ? 1 : 0);
};
