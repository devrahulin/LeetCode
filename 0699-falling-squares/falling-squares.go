func fallingSquares(positions [][]int) []int {
	type interval struct {
		l, r, h int
	}
	n := len(positions)
	placed := make([]interval, 0, n)
	ans := make([]int, n)
	maxH := 0

	for i, p := range positions {
		l, side := p[0], p[1]
		r := l + side
		base := 0
		for _, iv := range placed {
			if l < iv.r && iv.l < r && iv.h > base {
				base = iv.h
			}
		}
		h := base + side
		placed = append(placed, interval{l: l, r: r, h: h})
		if h > maxH {
			maxH = h
		}
		ans[i] = maxH
	}
	return ans
}
