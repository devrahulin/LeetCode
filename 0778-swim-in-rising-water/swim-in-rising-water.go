func swimInWater(grid [][]int) int {
	n := len(grid)
	dirs := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}

	canReach := func(t int) bool {
		if grid[0][0] > t {
			return false
		}
		vis := make([][]bool, n)
		for i := range vis {
			vis[i] = make([]bool, n)
		}
		stack := [][2]int{{0, 0}}
		vis[0][0] = true
		for len(stack) > 0 {
			cur := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			if cur[0] == n-1 && cur[1] == n-1 {
				return true
			}
			for _, d := range dirs {
				nr, nc := cur[0]+d[0], cur[1]+d[1]
				if nr >= 0 && nr < n && nc >= 0 && nc < n && !vis[nr][nc] && grid[nr][nc] <= t {
					vis[nr][nc] = true
					stack = append(stack, [2]int{nr, nc})
				}
			}
		}
		return false
	}

	lo, hi := grid[0][0], n*n-1
	for lo < hi {
		mid := (lo + hi) / 2
		if canReach(mid) {
			hi = mid
		} else {
			lo = mid + 1
		}
	}
	return lo
}
