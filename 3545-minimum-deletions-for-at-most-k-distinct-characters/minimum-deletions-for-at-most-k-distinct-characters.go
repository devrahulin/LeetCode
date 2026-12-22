import "sort"

func minDeletion(s string, k int) int {
    var cnt [26]int
    for i := 0; i < len(s); i++ {
        cnt[s[i]-'a']++
    }
    var freqs []int
    for _, c := range cnt {
        if c > 0 {
            freqs = append(freqs, c)
        }
    }
    if len(freqs) <= k {
        return 0
    }
    sort.Ints(freqs)
    ans := 0
    for i := 0; i < len(freqs)-k; i++ {
        ans += freqs[i]
    }
    return ans
}
