func arrangeCoins(n int) int {
    l, r := 0, n
    for l <= r {
        mid := l + (r-l)/2
        need := mid * (mid + 1) / 2
        if need == n {
            return mid
        }
        if need < n {
            l = mid + 1
        } else {
            r = mid - 1
        }
    }
    return r
}
