class Solution {
    private ListNode head;
    private Random rand = new Random();

    public Solution(ListNode head) {
        this.head = head;
    }

    public int getRandom() {
        int res = 0, i = 1;
        for (ListNode cur = head; cur != null; cur = cur.next, i++) {
            if (rand.nextInt(i) == 0) res = cur.val;
        }
        return res;
    }
}
