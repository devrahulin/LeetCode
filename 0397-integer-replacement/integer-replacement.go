func integerReplacement(n int) int {
    x := int64(n)
    steps := 0
    for x > 1 {
        if x&1 == 0 {
            x >>= 1
        } else if x == 3 || (x&2) == 0 {
            x--
        } else {
            x++
        }
        steps++
    }
    return steps
}
