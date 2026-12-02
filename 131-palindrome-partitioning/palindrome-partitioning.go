func partition(s string) [][]string {
    n := len(s)
    isPal := make([][]bool, n)
    for i := range isPal {
        isPal[i] = make([]bool, n)
    }
    for i := n - 1; i >= 0; i-- {
        for j := i; j < n; j++ {
            if s[i] == s[j] && (j-i <= 2 || isPal[i+1][j-1]) {
                isPal[i][j] = true
            }
        }
    }

    var res [][]string
    var path []string
    var dfs func(start int)
    dfs = func(start int) {
        if start == n {
            cp := make([]string, len(path))
            copy(cp, path)
            res = append(res, cp)
            return
        }
        for end := start; end < n; end++ {
            if isPal[start][end] {
                path = append(path, s[start:end+1])
                dfs(end + 1)
                path = path[:len(path)-1]
            }
        }
    }
    dfs(0)
    return res
}
