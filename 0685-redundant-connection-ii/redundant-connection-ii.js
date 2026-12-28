/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantDirectedConnection = function(edges) {
    const n = edges.length;
    const parentOf = new Array(n + 1).fill(0);
    let cand1 = null;
    let cand2 = null;

    for (const edge of edges) {
        const [u, v] = edge;
        if (parentOf[v] !== 0) {
            cand1 = [parentOf[v], v];
            cand2 = [u, v];
            break;
        }
        parentOf[v] = u;
    }

    const dsu = Array.from({ length: n + 1 }, (_, i) => i);
    const find = (x) => {
        while (dsu[x] !== x) {
            dsu[x] = dsu[dsu[x]];
            x = dsu[x];
        }
        return x;
    };

    for (const [u, v] of edges) {
        if (cand2 && u === cand2[0] && v === cand2[1]) {
            continue;
        }
        const ru = find(u);
        const rv = find(v);
        if (ru === rv) {
            return cand1 ? cand1 : [u, v];
        }
        dsu[rv] = ru;
    }

    return cand2;
};
