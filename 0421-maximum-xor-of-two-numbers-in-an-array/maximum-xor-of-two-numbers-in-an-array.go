func findMaximumXOR(nums []int) int {
    ans, mask := 0, 0
    for i := 30; i >= 0; i-- {
        mask |= 1 << i
        seen := make(map[int]bool, len(nums))
        for _, x := range nums {
            seen[x&mask] = true
        }
        cand := ans | (1 << i)
        for p := range seen {
            if seen[p^cand] {
                ans = cand
                break
            }
        }
    }
    return ans
}
