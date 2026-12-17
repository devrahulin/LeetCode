from collections import defaultdict, deque

class Solution:
    def calcEquation(self, equations: List[List[str]], values: List[float], queries: List[List[str]]) -> List[float]:
        g = defaultdict(list)
        for (a, b), v in zip(equations, values):
            g[a].append((b, v))
            g[b].append((a, 1.0 / v))

        def bfs(src, dst):
            if src not in g or dst not in g:
                return -1.0
            if src == dst:
                return 1.0
            q = deque([(src, 1.0)])
            vis = {src}
            while q:
                u, prod = q.popleft()
                if u == dst:
                    return prod
                for v, w in g[u]:
                    if v not in vis:
                        vis.add(v)
                        q.append((v, prod * w))
            return -1.0

        return [bfs(c, d) for c, d in queries]
