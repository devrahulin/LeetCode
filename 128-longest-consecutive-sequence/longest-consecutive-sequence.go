func longestConsecutive(nums []int) int {
    if len(nums) == 0 {
        return 0
    }
    set := make(map[int]struct{}, len(nums))
    for _, x := range nums {
        set[x] = struct{}{}
    }
    best := 0
    for x := range set {
        if _, hasPrev := set[x-1]; !hasPrev {
            cur := x
            length := 1
            for {
                if _, hasNext := set[cur+1]; !hasNext {
                    break
                }
                cur++
                length++
            }
            if length > best {
                best = length
            }
        }
    }
    return best
}
