func findCircleNum(isConnected [][]int) int {
    n := len(isConnected)
    vis := make([]bool, n)
    var dfs func(u int)
    dfs = func(u int) {
        vis[u] = true
        for v := 0; v < n; v++ {
            if isConnected[u][v] == 1 && !vis[v] {
                dfs(v)
            }
        }
    }
    provinces := 0
    for i := 0; i < n; i++ {
        if !vis[i] {
            provinces++
            dfs(i)
        }
    }
    return provinces
}
