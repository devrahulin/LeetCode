func countRangeSum(nums []int, lower int, upper int) int {
    n := len(nums)
    pref := make([]int64, n+1)
    for i := 0; i < n; i++ {
        pref[i+1] = pref[i] + int64(nums[i])
    }
    tmp := make([]int64, n+1)
    lo, hi := int64(lower), int64(upper)
    var sortCount func(int, int) int
    sortCount = func(l, r int) int {
        if r-l <= 1 {
            return 0
        }
        mid := (l + r) / 2
        cnt := sortCount(l, mid) + sortCount(mid, r)
        j, k := mid, mid
        for i := l; i < mid; i++ {
            for k < r && pref[k]-pref[i] < lo {
                k++
            }
            for j < r && pref[j]-pref[i] <= hi {
                j++
            }
            cnt += j - k
        }
        p, q, idx := l, mid, l
        for p < mid && q < r {
            if pref[p] <= pref[q] {
                tmp[idx] = pref[p]
                p++
            } else {
                tmp[idx] = pref[q]
                q++
            }
            idx++
        }
        for p < mid {
            tmp[idx] = pref[p]
            p++
            idx++
        }
        for q < r {
            tmp[idx] = pref[q]
            q++
            idx++
        }
        copy(pref[l:r], tmp[l:r])
        return cnt
    }
    return sortCount(0, n+1)
}
