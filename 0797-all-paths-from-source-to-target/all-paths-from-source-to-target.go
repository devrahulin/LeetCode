func allPathsSourceTarget(graph [][]int) [][]int {
	target := len(graph) - 1
	var res [][]int
	path := []int{0}

	var dfs func(u int)
	dfs = func(u int) {
		if u == target {
			cp := make([]int, len(path))
			copy(cp, path)
			res = append(res, cp)
			return
		}
		for _, v := range graph[u] {
			path = append(path, v)
			dfs(v)
			path = path[:len(path)-1]
		}
	}

	dfs(0)
	return res
}
