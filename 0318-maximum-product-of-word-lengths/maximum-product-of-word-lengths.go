func maxProduct(words []string) int {
    n := len(words)
    masks := make([]int, n)
    for i, w := range words {
        m := 0
        for j := 0; j < len(w); j++ {
            m |= 1 << (w[j] - 'a')
        }
        masks[i] = m
    }
    best := 0
    for i := 0; i < n; i++ {
        for j := i + 1; j < n; j++ {
            if masks[i]&masks[j] == 0 {
                prod := len(words[i]) * len(words[j])
                if prod > best {
                    best = prod
                }
            }
        }
    }
    return best
}
