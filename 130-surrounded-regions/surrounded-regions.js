var solve = function(board) {
    const m = board.length;
    const n = board[0].length;
    const queue = [];

    const enqueue = (r, c) => {
        if (r >= 0 && r < m && c >= 0 && c < n && board[r][c] === 'O') {
            board[r][c] = '#';
            queue.push([r, c]);
        }
    };

    for (let r = 0; r < m; r++) {
        enqueue(r, 0);
        enqueue(r, n - 1);
    }
    for (let c = 0; c < n; c++) {
        enqueue(0, c);
        enqueue(m - 1, c);
    }

    let head = 0;
    while (head < queue.length) {
        const [r, c] = queue[head++];
        enqueue(r + 1, c);
        enqueue(r - 1, c);
        enqueue(r, c + 1);
        enqueue(r, c - 1);
    }

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (board[r][c] === 'O') board[r][c] = 'X';
            else if (board[r][c] === '#') board[r][c] = 'O';
        }
    }
};
