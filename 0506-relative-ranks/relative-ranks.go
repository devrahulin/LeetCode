import (
    "sort"
    "strconv"
)

func findRelativeRanks(score []int) []string {
    n := len(score)
    idx := make([]int, n)
    for i := range idx {
        idx[i] = i
    }
    sort.Slice(idx, func(i, j int) bool {
        return score[idx[i]] > score[idx[j]]
    })
    res := make([]string, n)
    for rank, i := range idx {
        switch rank {
        case 0:
            res[i] = "Gold Medal"
        case 1:
            res[i] = "Silver Medal"
        case 2:
            res[i] = "Bronze Medal"
        default:
            res[i] = strconv.Itoa(rank + 1)
        }
    }
    return res
}
