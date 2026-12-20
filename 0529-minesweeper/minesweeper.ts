function updateBoard(board: string[][], click: number[]): string[][] {
    const m = board.length, n = board[0].length;
    const [cr, cc] = click;
    if (board[cr][cc] === 'M') {
        board[cr][cc] = 'X';
        return board;
    }

    const dirs = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
    ];
    const stack: [number, number][] = [[cr, cc]];

    while (stack.length > 0) {
        const [r, c] = stack.pop()!;
        if (board[r][c] !== 'E') continue;
        let mines = 0;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] === 'M') {
                mines++;
            }
        }
        if (mines > 0) {
            board[r][c] = String(mines);
        } else {
            board[r][c] = 'B';
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] === 'E') {
                    stack.push([nr, nc]);
                }
            }
        }
    }
    return board;
}
