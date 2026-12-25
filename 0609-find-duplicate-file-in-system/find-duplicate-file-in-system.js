/**
 * @param {string[]} paths
 * @return {string[][]}
 */
var findDuplicate = function(paths) {
    const map = new Map();
    for (const p of paths) {
        const parts = p.split(' ');
        const dir = parts[0];
        for (let i = 1; i < parts.length; i++) {
            const open = parts[i].indexOf('(');
            const name = parts[i].slice(0, open);
            const content = parts[i].slice(open + 1, -1);
            const full = dir + '/' + name;
            if (!map.has(content)) map.set(content, []);
            map.get(content).push(full);
        }
    }
    const res = [];
    for (const group of map.values()) {
        if (group.length > 1) res.push(group);
    }
    return res;
};
