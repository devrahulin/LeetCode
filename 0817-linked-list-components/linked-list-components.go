func numComponents(head *ListNode, nums []int) int {
	inSet := make(map[int]bool, len(nums))
	for _, x := range nums {
		inSet[x] = true
	}
	count := 0
	inComp := false
	for cur := head; cur != nil; cur = cur.Next {
		if inSet[cur.Val] {
			if !inComp {
				count++
				inComp = true
			}
		} else {
			inComp = false
		}
	}
	return count
}
