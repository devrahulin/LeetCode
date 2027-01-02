func letterCasePermutation(s string) []string {
	res := []string{""}
	for i := 0; i < len(s); i++ {
		ch := s[i]
		if (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') {
			lo, hi := ch, ch
			if ch >= 'a' && ch <= 'z' {
				hi = ch - 32
			} else {
				lo = ch + 32
			}
			n := len(res)
			for j := 0; j < n; j++ {
				cur := res[j]
				res[j] = cur + string(lo)
				res = append(res, cur+string(hi))
			}
		} else {
			for j := range res {
				res[j] += string(ch)
			}
		}
	}
	return res
}
