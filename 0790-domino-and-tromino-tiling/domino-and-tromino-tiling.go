func numTilings(n int) int {
	const mod = 1_000_000_007
	if n <= 1 {
		return 1
	}
	if n == 2 {
		return 2
	}
	a, b, c := 1, 1, 2
	for i := 3; i <= n; i++ {
		d := (2*c + a) % mod
		a, b, c = b, c, d
	}
	return c
}
