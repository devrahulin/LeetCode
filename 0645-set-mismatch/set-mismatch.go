func findErrorNums(nums []int) []int {
    n := len(nums)
    seen := make([]bool, n+1)
    dup := 0
    sum := 0
    for _, x := range nums {
        if seen[x] {
            dup = x
        }
        seen[x] = true
        sum += x
    }
    expected := n * (n + 1) / 2
    return []int{dup, dup + expected - sum}
}
