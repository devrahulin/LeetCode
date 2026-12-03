type pair struct {
    val int
    min int
}

type MinStack struct {
    st []pair
}

func Constructor() MinStack {
    return MinStack{}
}

func (this *MinStack) Push(val int) {
    m := val
    if len(this.st) > 0 && this.st[len(this.st)-1].min < m {
        m = this.st[len(this.st)-1].min
    }
    this.st = append(this.st, pair{val: val, min: m})
}

func (this *MinStack) Pop() {
    this.st = this.st[:len(this.st)-1]
}

func (this *MinStack) Top() int {
    return this.st[len(this.st)-1].val
}

func (this *MinStack) GetMin() int {
    return this.st[len(this.st)-1].min
}
