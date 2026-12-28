func repeatedStringMatch(a string, b string) int {
	k := (len(b) + len(a) - 1) / len(a)
	lps := make([]int, len(b))
	for i, j := 1, 0; i < len(b); i++ {
		for j > 0 && b[i] != b[j] {
			j = lps[j-1]
		}
		if b[i] == b[j] {
			j++
			lps[i] = j
		}
	}

	contains := func(reps int) bool {
		total := reps * len(a)
		j := 0
		for i := 0; i < total; i++ {
			ch := a[i%len(a)]
			for j > 0 && ch != b[j] {
				j = lps[j-1]
			}
			if ch == b[j] {
				j++
				if j == len(b) {
					return true
				}
			}
		}
		return false
	}

	if contains(k) {
		return k
	}
	if contains(k + 1) {
		return k + 1
	}
	return -1
}
