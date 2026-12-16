var countNumbersWithUniqueDigits = function(n) {
    if (n === 0) return 1;
    let ans = 10, unique = 9, avail = 9;
    for (let i = 2; i <= n && avail > 0; i++) {
        unique *= avail;
        ans += unique;
        avail--;
    }
    return ans;
};
