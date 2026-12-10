class TrieNode {
    ch: (TrieNode | null)[] = new Array(26).fill(null);
    word: string | null = null;
}

function findWords(board: string[][], words: string[]): string[] {
    const root = new TrieNode();
    for (const w of words) {
        let cur = root;
        for (let i = 0; i < w.length; i++) {
            const idx = w.charCodeAt(i) - 97;
            if (!cur.ch[idx]) cur.ch[idx] = new TrieNode();
            cur = cur.ch[idx]!;
        }
        cur.word = w;
    }

    const m = board.length, n = board[0].length;
    const res: string[] = [];

    const dfs = (r: number, c: number, node: TrieNode): void => {
        const ch = board[r][c];
        if (ch === '#') return;
        const next = node.ch[ch.charCodeAt(0) - 97];
        if (!next) return;
        if (next.word !== null) {
            res.push(next.word);
            next.word = null;
        }
        board[r][c] = '#';
        if (r > 0) dfs(r - 1, c, next);
        if (r + 1 < m) dfs(r + 1, c, next);
        if (c > 0) dfs(r, c - 1, next);
        if (c + 1 < n) dfs(r, c + 1, next);
        board[r][c] = ch;
    };

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            dfs(r, c, root);
        }
    }
    return res;
}
