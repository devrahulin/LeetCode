function countOfAtoms(formula: string): string {
    const n = formula.length;
    const stack: Map<string, number>[] = [new Map()];
    let i = 0;

    while (i < n) {
        const ch = formula[i];
        if (ch === '(') {
            stack.push(new Map());
            i++;
        } else if (ch === ')') {
            i++;
            let mult = 0;
            while (i < n && formula[i] >= '0' && formula[i] <= '9') {
                mult = mult * 10 + (formula.charCodeAt(i) - 48);
                i++;
            }
            if (mult === 0) mult = 1;
            const top = stack.pop()!;
            const cur = stack[stack.length - 1];
            for (const [atom, cnt] of top.entries()) {
                cur.set(atom, (cur.get(atom) ?? 0) + cnt * mult);
            }
        } else {
            let start = i++;
            while (i < n && formula[i] >= 'a' && formula[i] <= 'z') i++;
            const atom = formula.slice(start, i);
            let cnt = 0;
            while (i < n && formula[i] >= '0' && formula[i] <= '9') {
                cnt = cnt * 10 + (formula.charCodeAt(i) - 48);
                i++;
            }
            if (cnt === 0) cnt = 1;
            const cur = stack[stack.length - 1];
            cur.set(atom, (cur.get(atom) ?? 0) + cnt);
        }
    }

    const counts = stack[0];
    const keys = Array.from(counts.keys()).sort();
    let out = '';
    for (const k of keys) {
        const v = counts.get(k)!;
        out += v > 1 ? k + v : k;
    }
    return out;
};
