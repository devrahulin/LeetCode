import "math/rand"

type Solution struct {
    prefix []int
    total  int
}

func Constructor(w []int) Solution {
    prefix := make([]int, len(w))
    sum := 0
    for i, x := range w {
        sum += x
        prefix[i] = sum
    }
    return Solution{prefix: prefix, total: sum}
}

func (this *Solution) PickIndex() int {
    target := rand.Intn(this.total) + 1
    lo, hi := 0, len(this.prefix)-1
    for lo < hi {
        mid := lo + (hi-lo)/2
        if this.prefix[mid] < target {
            lo = mid + 1
        } else {
            hi = mid
        }
    }
    return lo
}
