func containVirus(isInfected [][]int) int {
	m, n := len(isInfected), len(isInfected[0])
	dirs := [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
	ans := 0

	for {
		visited := make([][]bool, m)
		for i := range visited {
			visited[i] = make([]bool, n)
		}
		var regions [][][2]int
		var frontiers []map[int]struct{}
		var walls []int

		for r := 0; r < m; r++ {
			for c := 0; c < n; c++ {
				if isInfected[r][c] == 1 && !visited[r][c] {
					var cells [][2]int
					frontier := make(map[int]struct{})
					w := 0
					stack := [][2]int{{r, c}}
					visited[r][c] = true
					for len(stack) > 0 {
						cur := stack[len(stack)-1]
						stack = stack[:len(stack)-1]
						cells = append(cells, cur)
						for _, d := range dirs {
							nr, nc := cur[0]+d[0], cur[1]+d[1]
							if nr >= 0 && nr < m && nc >= 0 && nc < n {
								if isInfected[nr][nc] == 0 {
									frontier[nr*n+nc] = struct{}{}
									w++
								} else if isInfected[nr][nc] == 1 && !visited[nr][nc] {
									visited[nr][nc] = true
									stack = append(stack, [2]int{nr, nc})
								}
							}
						}
					}
					regions = append(regions, cells)
					frontiers = append(frontiers, frontier)
					walls = append(walls, w)
				}
			}
		}

		if len(regions) == 0 {
			break
		}
		best := 0
		for i := 1; i < len(frontiers); i++ {
			if len(frontiers[i]) > len(frontiers[best]) {
				best = i
			}
		}
		if len(frontiers[best]) == 0 {
			break
		}
		ans += walls[best]
		for _, cell := range regions[best] {
			isInfected[cell[0]][cell[1]] = -1
		}
		for i, f := range frontiers {
			if i == best {
				continue
			}
			for key := range f {
				isInfected[key/n][key%n] = 1
			}
		}
	}
	return ans
}
