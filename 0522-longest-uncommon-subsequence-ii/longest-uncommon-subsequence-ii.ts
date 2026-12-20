function findLUSlength(strs: string[]): number {
    const isSubseq = (a: string, b: string): boolean => {
        let i = 0;
        for (let j = 0; j < b.length && i < a.length; j++) {
            if (a[i] === b[j]) i++;
        }
        return i === a.length;
    };

    strs.sort((a, b) => b.length - a.length);
    for (let i = 0; i < strs.length; i++) {
        let ok = true;
        for (let j = 0; j < strs.length; j++) {
            if (i === j) continue;
            if (strs[j].length < strs[i].length) break;
            if (isSubseq(strs[i], strs[j])) {
                ok = false;
                break;
            }
        }
        if (ok) return strs[i].length;
    }
    return -1;
}
