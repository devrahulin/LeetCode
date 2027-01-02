var ambiguousCoordinates = function(s) {
    const digits = s.slice(1, -1);
    const validNums = (t) => {
        const res = [];
        const n = t.length;
        if (n === 1 || t[0] !== '0') res.push(t);
        for (let i = 1; i < n; i++) {
            const left = t.slice(0, i);
            const right = t.slice(i);
            if ((left.length > 1 && left[0] === '0') || right[right.length - 1] === '0') {
                continue;
            }
            res.push(left + '.' + right);
        }
        return res;
    };

    const ans = [];
    for (let i = 1; i < digits.length; i++) {
        const lefts = validNums(digits.slice(0, i));
        const rights = validNums(digits.slice(i));
        for (const l of lefts) {
            for (const r of rights) {
                ans.push(`(${l}, ${r})`);
            }
        }
    }
    return ans;
};
