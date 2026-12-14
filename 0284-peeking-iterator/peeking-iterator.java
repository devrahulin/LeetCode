class PeekingIterator implements Iterator<Integer> {
    private Iterator<Integer> it;
    private Integer nextVal;

    public PeekingIterator(Iterator<Integer> iterator) {
        this.it = iterator;
        this.nextVal = it.hasNext() ? it.next() : null;
    }

    public Integer peek() {
        return nextVal;
    }

    @Override
    public Integer next() {
        Integer res = nextVal;
        nextVal = it.hasNext() ? it.next() : null;
        return res;
    }

    @Override
    public boolean hasNext() {
        return nextVal != null;
    }
}
