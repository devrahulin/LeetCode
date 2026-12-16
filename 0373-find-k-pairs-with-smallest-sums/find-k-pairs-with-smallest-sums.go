import "container/heap"

type pair struct {
    sum, i, j int
}

type minHeap []pair

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(a, b int) bool { return h[a].sum < h[b].sum }
func (h minHeap) Swap(a, b int)      { h[a], h[b] = h[b], h[a] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(pair)) }
func (h *minHeap) Pop() any {
    old := *h
    n := len(old)
    x := old[n-1]
    *h = old[:n-1]
    return x
}

func kSmallestPairs(nums1 []int, nums2 []int, k int) [][]int {
    h := &minHeap{}
    for i := 0; i < len(nums1) && i < k; i++ {
        *h = append(*h, pair{nums1[i] + nums2[0], i, 0})
    }
    heap.Init(h)
    var res [][]int
    for h.Len() > 0 && len(res) < k {
        p := heap.Pop(h).(pair)
        res = append(res, []int{nums1[p.i], nums2[p.j]})
        if p.j+1 < len(nums2) {
            heap.Push(h, pair{nums1[p.i] + nums2[p.j+1], p.i, p.j + 1})
        }
    }
    return res
}
