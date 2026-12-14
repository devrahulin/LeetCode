type NumMatrix struct {
    pref [][]int
}

func Constructor(matrix [][]int) NumMatrix {
    m, n := len(matrix), len(matrix[0])
    pref := make([][]int, m+1)
    for i := range pref {
        pref[i] = make([]int, n+1)
    }
    for i := 1; i <= m; i++ {
        for j := 1; j <= n; j++ {
            pref[i][j] = matrix[i-1][j-1] + pref[i-1][j] + pref[i][j-1] - pref[i-1][j-1]
        }
    }
    return NumMatrix{pref: pref}
}

func (this *NumMatrix) SumRegion(row1 int, col1 int, row2 int, col2 int) int {
    return this.pref[row2+1][col2+1] - this.pref[row1][col2+1] - this.pref[row2+1][col1] + this.pref[row1][col1]
}
