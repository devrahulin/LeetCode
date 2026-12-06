from collections import defaultdict

class Solution:
    def validArrangement(self, pairs: list[list[int]]) -> list[list[int]]:
        adj = defaultdict(list)
        outdeg = defaultdict(int)
        indeg = defaultdict(int)
        for u, v in pairs:
            adj[u].append(v)
            outdeg[u] += 1
            indeg[v] += 1

        start = pairs[0][0]
        for u in outdeg:
            if outdeg[u] - indeg[u] == 1:
                start = u
                break

        stack = [start]
        path = []
        while stack:
            u = stack[-1]
            if adj[u]:
                stack.append(adj[u].pop())
            else:
                path.append(stack.pop())

        path.reverse()
        return [[path[i], path[i + 1]] for i in range(len(path) - 1)]
