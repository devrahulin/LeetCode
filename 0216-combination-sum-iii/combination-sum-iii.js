var combinationSum3 = function(k, n) {
    const res = [];
    const path = [];
    const dfs = (start, rem) => {
        if (path.length === k) {
            if (rem === 0) res.push([...path]);
            return;
        }
        for (let i = start; i <= 9; i++) {
            if (i > rem) break;
            path.push(i);
            dfs(i + 1, rem - i);
            path.pop();
        }
    };
    dfs(1, n);
    return res;
};
