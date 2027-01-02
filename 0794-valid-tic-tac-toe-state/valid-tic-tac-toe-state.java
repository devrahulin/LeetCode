class Solution {
    private boolean wins(String[] b, char p) {
        for (int i = 0; i < 3; i++) {
            if (b[i].charAt(0) == p && b[i].charAt(1) == p && b[i].charAt(2) == p) return true;
            if (b[0].charAt(i) == p && b[1].charAt(i) == p && b[2].charAt(i) == p) return true;
        }
        if (b[0].charAt(0) == p && b[1].charAt(1) == p && b[2].charAt(2) == p) return true;
        if (b[0].charAt(2) == p && b[1].charAt(1) == p && b[2].charAt(0) == p) return true;
        return false;
    }

    public boolean validTicTacToe(String[] board) {
        int x = 0, o = 0;
        for (String row : board) {
            for (int i = 0; i < 3; i++) {
                char c = row.charAt(i);
                if (c == 'X') x++;
                else if (c == 'O') o++;
            }
        }
        if (o != x && o != x - 1) return false;
        boolean xWin = wins(board, 'X');
        boolean oWin = wins(board, 'O');
        if (xWin && oWin) return false;
        if (xWin && x != o + 1) return false;
        if (oWin && x != o) return false;
        return true;
    }
}
