import "sort"

type SummaryRanges struct {
    seen map[int]bool
}

func Constructor() SummaryRanges {
    return SummaryRanges{seen: make(map[int]bool)}
}

func (this *SummaryRanges) AddNum(value int) {
    this.seen[value] = true
}

func (this *SummaryRanges) GetIntervals() [][]int {
    if len(this.seen) == 0 {
        return nil
    }
    vals := make([]int, 0, len(this.seen))
    for k := range this.seen {
        vals = append(vals, k)
    }
    sort.Ints(vals)
    var res [][]int
    start, end := vals[0], vals[0]
    for i := 1; i < len(vals); i++ {
        if vals[i] == end+1 {
            end = vals[i]
        } else {
            res = append(res, []int{start, end})
            start, end = vals[i], vals[i]
        }
    }
    res = append(res, []int{start, end})
    return res
}
