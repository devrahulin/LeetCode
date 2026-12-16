class Solution {
public:
    bool isRectangleCover(vector<vector<int>>& rectangles) {
        long long area = 0;
        int minX = INT_MAX, minY = INT_MAX, maxX = INT_MIN, maxY = INT_MIN;
        unordered_set<long long> corners;
        auto toggle = [&](int x, int y) {
            long long key = ((long long)(x + 100000) << 20) | (long long)(y + 100000);
            if (!corners.insert(key).second) corners.erase(key);
        };
        for (const auto& r : rectangles) {
            int x1 = r[0], y1 = r[1], x2 = r[2], y2 = r[3];
            minX = min(minX, x1);
            minY = min(minY, y1);
            maxX = max(maxX, x2);
            maxY = max(maxY, y2);
            area += (long long)(x2 - x1) * (y2 - y1);
            toggle(x1, y1);
            toggle(x1, y2);
            toggle(x2, y1);
            toggle(x2, y2);
        }
        if (area != (long long)(maxX - minX) * (maxY - minY)) return false;
        if (corners.size() != 4) return false;
        auto has = [&](int x, int y) {
            long long key = ((long long)(x + 100000) << 20) | (long long)(y + 100000);
            return corners.count(key) > 0;
        };
        return has(minX, minY) && has(minX, maxY) && has(maxX, minY) && has(maxX, maxY);
    }
};
