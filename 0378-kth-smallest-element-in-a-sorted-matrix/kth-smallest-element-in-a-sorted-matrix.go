func kthSmallest(matrix [][]int, k int) int {
    n := len(matrix)
    lo, hi := matrix[0][0], matrix[n-1][n-1]
    countLE := func(mid int) int {
        cnt, r, c := 0, n-1, 0
        for r >= 0 && c < n {
            if matrix[r][c] <= mid {
                cnt += r + 1
                c++
            } else {
                r--
            }
        }
        return cnt
    }
    for lo < hi {
        mid := lo + (hi-lo)/2
        if countLE(mid) < k {
            lo = mid + 1
        } else {
            hi = mid
        }
    }
    return lo
}
