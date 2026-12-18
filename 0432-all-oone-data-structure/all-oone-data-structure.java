class AllOne {
    private static class Node {
        int count;
        Set<String> keys = new HashSet<>();
        Node prev, next;
        Node(int c) { count = c; }
    }

    private Node head = new Node(0), tail = new Node(0);
    private Map<String, Node> map = new HashMap<>();

    public AllOne() {
        head.next = tail;
        tail.prev = head;
    }

    private void insertAfter(Node prev, Node node) {
        node.prev = prev;
        node.next = prev.next;
        prev.next.prev = node;
        prev.next = node;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    public void inc(String key) {
        if (!map.containsKey(key)) {
            Node first = head.next;
            if (first == tail || first.count > 1) {
                first = new Node(1);
                insertAfter(head, first);
            }
            first.keys.add(key);
            map.put(key, first);
        } else {
            Node cur = map.get(key);
            Node nxt = cur.next;
            if (nxt == tail || nxt.count > cur.count + 1) {
                nxt = new Node(cur.count + 1);
                insertAfter(cur, nxt);
            }
            nxt.keys.add(key);
            map.put(key, nxt);
            cur.keys.remove(key);
            if (cur.keys.isEmpty()) remove(cur);
        }
    }

    public void dec(String key) {
        Node cur = map.get(key);
        if (cur.count == 1) {
            map.remove(key);
        } else {
            Node prev = cur.prev;
            if (prev == head || prev.count < cur.count - 1) {
                prev = new Node(cur.count - 1);
                insertAfter(cur.prev, prev);
            }
            prev.keys.add(key);
            map.put(key, prev);
        }
        cur.keys.remove(key);
        if (cur.keys.isEmpty()) remove(cur);
    }

    public String getMaxKey() {
        return tail.prev == head ? "" : tail.prev.keys.iterator().next();
    }

    public String getMinKey() {
        return head.next == tail ? "" : head.next.keys.iterator().next();
    }
}
