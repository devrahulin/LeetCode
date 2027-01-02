class Solution {
    public int numBusesToDestination(int[][] routes, int source, int target) {
        if (source == target) return 0;
        Map<Integer, List<Integer>> stopToRoutes = new HashMap<>();
        for (int r = 0; r < routes.length; r++) {
            for (int stop : routes[r]) {
                stopToRoutes.computeIfAbsent(stop, k -> new ArrayList<>()).add(r);
            }
        }
        if (!stopToRoutes.containsKey(source) || !stopToRoutes.containsKey(target)) {
            return -1;
        }

        boolean[] visRoute = new boolean[routes.length];
        Set<Integer> visStop = new HashSet<>();
        Deque<Integer> q = new ArrayDeque<>();
        q.offer(source);
        visStop.add(source);
        int buses = 0;

        while (!q.isEmpty()) {
            buses++;
            int sz = q.size();
            for (int s = 0; s < sz; s++) {
                int stop = q.poll();
                List<Integer> rList = stopToRoutes.get(stop);
                if (rList == null) continue;
                for (int r : rList) {
                    if (visRoute[r]) continue;
                    visRoute[r] = true;
                    for (int nxt : routes[r]) {
                        if (nxt == target) return buses;
                        if (visStop.add(nxt)) {
                            q.offer(nxt);
                        }
                    }
                }
            }
        }
        return -1;
    }
}
