func reversePairs(nums []int) int {
    tmp := make([]int, len(nums))
    var sortCount func(l, r int) int
    sortCount = func(l, r int) int {
        if l >= r {
            return 0
        }
        mid := l + (r-l)/2
        cnt := sortCount(l, mid) + sortCount(mid+1, r)

        j := mid + 1
        for i := l; i <= mid; i++ {
            for j <= r && int64(nums[i]) > 2*int64(nums[j]) {
                j++
            }
            cnt += j - (mid + 1)
        }

        i, k := l, l
        j = mid + 1
        for i <= mid && j <= r {
            if nums[i] <= nums[j] {
                tmp[k] = nums[i]
                i++
            } else {
                tmp[k] = nums[j]
                j++
            }
            k++
        }
        for i <= mid {
            tmp[k] = nums[i]
            i++
            k++
        }
        for j <= r {
            tmp[k] = nums[j]
            j++
            k++
        }
        copy(nums[l:r+1], tmp[l:r+1])
        return cnt
    }
    return sortCount(0, len(nums)-1)
}
