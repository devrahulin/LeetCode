func findTheDifference(s string, t string) byte {
    var x byte
    for i := 0; i < len(s); i++ {
        x ^= s[i]
    }
    for i := 0; i < len(t); i++ {
        x ^= t[i]
    }
    return x
}
