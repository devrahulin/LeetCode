class MyCalendarTwo {
    private final List<int[]> booked = new ArrayList<>();
    private final List<int[]> overlaps = new ArrayList<>();

    public MyCalendarTwo() {
    }

    public boolean book(int startTime, int endTime) {
        for (int[] o : overlaps) {
            if (startTime < o[1] && o[0] < endTime) {
                return false;
            }
        }
        for (int[] b : booked) {
            if (startTime < b[1] && b[0] < endTime) {
                overlaps.add(new int[]{Math.max(startTime, b[0]), Math.min(endTime, b[1])});
            }
        }
        booked.add(new int[]{startTime, endTime});
        return true;
    }
}
