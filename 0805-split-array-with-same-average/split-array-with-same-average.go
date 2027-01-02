func splitArraySameAverage(nums []int) bool {
	n := len(nums)
	if n == 1 {
		return false
	}
	total := 0
	for _, x := range nums {
		total += x
	}
	m := n / 2
	possible := false
	for k := 1; k <= m; k++ {
		if total*k%n == 0 {
			possible = true
			break
		}
	}
	if !possible {
		return false
	}

	dp := make([]map[int]bool, m+1)
	for i := range dp {
		dp[i] = make(map[int]bool)
	}
	dp[0][0] = true

	for _, x := range nums {
		for k := m; k >= 1; k-- {
			for s := range dp[k-1] {
				dp[k][s+x] = true
			}
		}
	}

	for k := 1; k <= m; k++ {
		if total*k%n == 0 {
			target := total * k / n
			if dp[k][target] {
				return true
			}
		}
	}
	return false
}
