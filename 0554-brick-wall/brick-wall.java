import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public int leastBricks(List<List<Integer>> wall) {
        Map<Long, Integer> edges = new HashMap<>();
        int maxEdges = 0;
        for (List<Integer> row : wall) {
            long pos = 0;
            for (int i = 0; i < row.size() - 1; i++) {
                pos += row.get(i);
                int cnt = edges.merge(pos, 1, Integer::sum);
                if (cnt > maxEdges) maxEdges = cnt;
            }
        }
        return wall.size() - maxEdges;
    }
}
