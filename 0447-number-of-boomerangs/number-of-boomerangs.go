func numberOfBoomerangs(points [][]int) int {
    ans := 0
    for i, p := range points {
        cnt := make(map[int]int, len(points))
        for j, q := range points {
            if i == j {
                continue
            }
            dx, dy := p[0]-q[0], p[1]-q[1]
            d2 := dx*dx + dy*dy
            ans += 2 * cnt[d2]
            cnt[d2]++
        }
    }
    return ans
}
