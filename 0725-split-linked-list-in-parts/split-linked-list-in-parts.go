func splitListToParts(head *ListNode, k int) []*ListNode {
	n := 0
	for cur := head; cur != nil; cur = cur.Next {
		n++
	}
	base, extra := n/k, n%k
	res := make([]*ListNode, k)
	cur := head
	for i := 0; i < k && cur != nil; i++ {
		res[i] = cur
		size := base
		if i < extra {
			size++
		}
		for j := 1; j < size; j++ {
			cur = cur.Next
		}
		next := cur.Next
		cur.Next = nil
		cur = next
	}
	return res
}
