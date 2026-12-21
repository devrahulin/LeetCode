func reverseWords(s string) string {
    b := []byte(s)
    n := len(b)
    start := 0
    for i := 0; i <= n; i++ {
        if i == n || b[i] == ' ' {
            for l, r := start, i-1; l < r; l, r = l+1, r-1 {
                b[l], b[r] = b[r], b[l]
            }
            start = i + 1
        }
    }
    return string(b)
}
