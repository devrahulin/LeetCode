func findKthNumber(m int, n int, k int) int {
    lo, hi := 1, m*n
    for lo < hi {
        mid := lo + (hi-lo)/2
        cnt := 0
        for i := 1; i <= m; i++ {
            c := mid / i
            if c > n {
                c = n
            }
            cnt += c
        }
        if cnt < k {
            lo = mid + 1
        } else {
            hi = mid
        }
    }
    return lo
}
