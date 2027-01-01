type listNode struct {
	val  int
	next *listNode
}

type MyLinkedList struct {
	head *listNode
	size int
}

func Constructor() MyLinkedList {
	return MyLinkedList{head: &listNode{}}
}

func (this *MyLinkedList) Get(index int) int {
	if index < 0 || index >= this.size {
		return -1
	}
	cur := this.head.next
	for i := 0; i < index; i++ {
		cur = cur.next
	}
	return cur.val
}

func (this *MyLinkedList) AddAtHead(val int) {
	this.AddAtIndex(0, val)
}

func (this *MyLinkedList) AddAtTail(val int) {
	this.AddAtIndex(this.size, val)
}

func (this *MyLinkedList) AddAtIndex(index int, val int) {
	if index > this.size {
		return
	}
	if index < 0 {
		index = 0
	}
	prev := this.head
	for i := 0; i < index; i++ {
		prev = prev.next
	}
	prev.next = &listNode{val: val, next: prev.next}
	this.size++
}

func (this *MyLinkedList) DeleteAtIndex(index int) {
	if index < 0 || index >= this.size {
		return
	}
	prev := this.head
	for i := 0; i < index; i++ {
		prev = prev.next
	}
	prev.next = prev.next.next
	this.size--
}
