func reverseBits(n int) int {
    var res int
    for i := 0; i < 32; i++ {
        res = (res << 1) | (n & 1)
        n >>= 1
    }
    return res
}
