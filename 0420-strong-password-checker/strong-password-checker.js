var strongPasswordChecker = function(password) {
    const n = password.length;
    let hasLower = 0, hasUpper = 0, hasDigit = 0;
    for (const c of password) {
        if (c >= 'a' && c <= 'z') hasLower = 1;
        else if (c >= 'A' && c <= 'Z') hasUpper = 1;
        else if (c >= '0' && c <= '9') hasDigit = 1;
    }
    const missing = 3 - (hasLower + hasUpper + hasDigit);

    if (n < 6) return Math.max(missing, 6 - n);

    let replace = 0, one = 0, two = 0;
    for (let i = 0; i < n; ) {
        let j = i;
        while (j < n && password[j] === password[i]) j++;
        const len = j - i;
        if (len >= 3) {
            replace += Math.floor(len / 3);
            if (len % 3 === 0) one++;
            else if (len % 3 === 1) two++;
        }
        i = j;
    }

    if (n <= 20) return Math.max(missing, replace);

    let del = n - 20;
    replace -= Math.min(del, one);
    replace -= Math.min(Math.max(del - one, 0), two * 2) >> 1;
    replace -= Math.floor(Math.max(del - one - two * 2, 0) / 3);
    return (n - 20) + Math.max(missing, replace);
};
