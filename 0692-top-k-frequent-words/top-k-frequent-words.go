import "container/heap"

type wordFreq struct {
	word  string
	count int
}

type minHeap []wordFreq

func (h minHeap) Len() int { return len(h) }
func (h minHeap) Less(i, j int) bool {
	if h[i].count != h[j].count {
		return h[i].count < h[j].count
	}
	return h[i].word > h[j].word
}
func (h minHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *minHeap) Push(x any)   { *h = append(*h, x.(wordFreq)) }
func (h *minHeap) Pop() any {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

func topKFrequent(words []string, k int) []string {
	freq := make(map[string]int, len(words))
	for _, w := range words {
		freq[w]++
	}

	h := &minHeap{}
	heap.Init(h)
	for w, c := range freq {
		heap.Push(h, wordFreq{word: w, count: c})
		if h.Len() > k {
			heap.Pop(h)
		}
	}

	res := make([]string, k)
	for i := k - 1; i >= 0; i-- {
		res[i] = heap.Pop(h).(wordFreq).word
	}
	return res
}
