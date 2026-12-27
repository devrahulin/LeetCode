func isPossible(nums []int) bool {
    freq := make(map[int]int)
    need := make(map[int]int)
    for _, x := range nums {
        freq[x]++
    }
    for _, x := range nums {
        if freq[x] == 0 {
            continue
        }
        if need[x] > 0 {
            need[x]--
            need[x+1]++
        } else if freq[x+1] > 0 && freq[x+2] > 0 {
            freq[x+1]--
            freq[x+2]--
            need[x+3]++
        } else {
            return false
        }
        freq[x]--
    }
    return true
}
