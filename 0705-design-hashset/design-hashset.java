class MyHashSet {
    private static final int BUCKETS = 1009;

    private static class Node {
        int key;
        Node next;
        Node(int key, Node next) {
            this.key = key;
            this.next = next;
        }
    }

    private final Node[] table = new Node[BUCKETS];

    public MyHashSet() {
    }

    public void add(int key) {
        int idx = key % BUCKETS;
        for (Node cur = table[idx]; cur != null; cur = cur.next) {
            if (cur.key == key) {
                return;
            }
        }
        table[idx] = new Node(key, table[idx]);
    }

    public void remove(int key) {
        int idx = key % BUCKETS;
        Node prev = null;
        for (Node cur = table[idx]; cur != null; prev = cur, cur = cur.next) {
            if (cur.key == key) {
                if (prev == null) {
                    table[idx] = cur.next;
                } else {
                    prev.next = cur.next;
                }
                return;
            }
        }
    }

    public boolean contains(int key) {
        int idx = key % BUCKETS;
        for (Node cur = table[idx]; cur != null; cur = cur.next) {
            if (cur.key == key) {
                return true;
            }
        }
        return false;
    }
}
