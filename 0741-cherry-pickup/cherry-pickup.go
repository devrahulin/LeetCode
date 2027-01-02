func cherryPickup(grid [][]int) int {
	n := len(grid)
	const negInf = -1 << 30
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
		for j := range dp[i] {
			dp[i][j] = negInf
		}
	}
	dp[0][0] = grid[0][0]

	for t := 1; t <= 2*n-2; t++ {
		ndp := make([][]int, n)
		for i := range ndp {
			ndp[i] = make([]int, n)
			for j := range ndp[i] {
				ndp[i][j] = negInf
			}
		}
		lo := 0
		if t-(n-1) > lo {
			lo = t - (n - 1)
		}
		hi := n - 1
		if t < hi {
			hi = t
		}
		for r1 := lo; r1 <= hi; r1++ {
			c1 := t - r1
			if grid[r1][c1] == -1 {
				continue
			}
			for r2 := lo; r2 <= hi; r2++ {
				c2 := t - r2
				if grid[r2][c2] == -1 {
					continue
				}
				best := dp[r1][r2]
				if r1 > 0 && dp[r1-1][r2] > best {
					best = dp[r1-1][r2]
				}
				if r2 > 0 && dp[r1][r2-1] > best {
					best = dp[r1][r2-1]
				}
				if r1 > 0 && r2 > 0 && dp[r1-1][r2-1] > best {
					best = dp[r1-1][r2-1]
				}
				if best == negInf {
					continue
				}
				val := grid[r1][c1]
				if r1 != r2 {
					val += grid[r2][c2]
				}
				ndp[r1][r2] = best + val
			}
		}
		dp = ndp
	}

	if dp[n-1][n-1] < 0 {
		return 0
	}
	return dp[n-1][n-1]
}
