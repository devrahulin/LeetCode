func maxChunksToSorted(arr []int) int {
	stack := make([]int, 0, len(arr))
	for _, x := range arr {
		if len(stack) == 0 || x >= stack[len(stack)-1] {
			stack = append(stack, x)
		} else {
			mx := stack[len(stack)-1]
			stack = stack[:len(stack)-1]
			for len(stack) > 0 && stack[len(stack)-1] > x {
				stack = stack[:len(stack)-1]
			}
			stack = append(stack, mx)
		}
	}
	return len(stack)
}
