import "math/rand"

type Solution struct {
    orig []int
}

func Constructor(nums []int) Solution {
    cp := make([]int, len(nums))
    copy(cp, nums)
    return Solution{orig: cp}
}

func (this *Solution) Reset() []int {
    return this.orig
}

func (this *Solution) Shuffle() []int {
    res := make([]int, len(this.orig))
    copy(res, this.orig)
    for i := len(res) - 1; i > 0; i-- {
        j := rand.Intn(i + 1)
        res[i], res[j] = res[j], res[i]
    }
    return res
}
