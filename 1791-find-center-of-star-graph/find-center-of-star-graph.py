class Solution:
    def findCenter(self, edges: list[list[int]]) -> int:
        a, b = edges[0]
        return a if a == edges[1][0] or a == edges[1][1] else b
