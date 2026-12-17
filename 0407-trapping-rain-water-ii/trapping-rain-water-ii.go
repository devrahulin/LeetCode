import "container/heap"

type cell struct {
    h, r, c int
}

type minHeap []cell

func (h minHeap) Len() int           { return len(h) }
func (h minHeap) Less(a, b int) bool { return h[a].h < h[b].h }
func (h minHeap) Swap(a, b int)      { h[a], h[b] = h[b], h[a] }
func (h *minHeap) Push(x any)        { *h = append(*h, x.(cell)) }
func (h *minHeap) Pop() any {
    old := *h
    n := len(old)
    x := old[n-1]
    *h = old[:n-1]
    return x
}

func trapRainWater(heightMap [][]int) int {
    m, n := len(heightMap), len(heightMap[0])
    if m < 3 || n < 3 {
        return 0
    }
    vis := make([][]bool, m)
    for i := range vis {
        vis[i] = make([]bool, n)
    }
    h := &minHeap{}
    for r := 0; r < m; r++ {
        for _, c := range []int{0, n - 1} {
            vis[r][c] = true
            *h = append(*h, cell{heightMap[r][c], r, c})
        }
    }
    for c := 1; c < n-1; c++ {
        for _, r := range []int{0, m - 1} {
            vis[r][c] = true
            *h = append(*h, cell{heightMap[r][c], r, c})
        }
    }
    heap.Init(h)
    dirs := [5]int{0, 1, 0, -1, 0}
    ans := 0
    for h.Len() > 0 {
        cur := heap.Pop(h).(cell)
        for d := 0; d < 4; d++ {
            nr, nc := cur.r+dirs[d], cur.c+dirs[d+1]
            if nr >= 0 && nr < m && nc >= 0 && nc < n && !vis[nr][nc] {
                vis[nr][nc] = true
                nh := heightMap[nr][nc]
                if nh < cur.h {
                    ans += cur.h - nh
                    nh = cur.h
                }
                heap.Push(h, cell{nh, nr, nc})
            }
        }
    }
    return ans
}
