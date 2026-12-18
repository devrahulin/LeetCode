var frequencySort = function(s) {
    const cnt = new Map();
    for (const c of s) cnt.set(c, (cnt.get(c) || 0) + 1);
    return [...cnt.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([c, n]) => c.repeat(n))
        .join('');
};
