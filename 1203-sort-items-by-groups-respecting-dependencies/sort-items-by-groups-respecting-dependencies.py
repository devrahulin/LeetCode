from collections import deque

class Solution:
    def sortItems(self, n: int, m: int, group: list[int], beforeItems: list[list[int]]) -> list[int]:
        for i in range(n):
            if group[i] == -1:
                group[i] = m
                m += 1

        item_graph = [[] for _ in range(n)]
        item_indeg = [0] * n
        group_graph = [[] for _ in range(m)]
        group_indeg = [0] * m

        for curr in range(n):
            for prev in beforeItems[curr]:
                item_graph[prev].append(curr)
                item_indeg[curr] += 1
                if group[prev] != group[curr]:
                    group_graph[group[prev]].append(group[curr])
                    group_indeg[group[curr]] += 1

        def topo_sort(graph, indeg):
            q = deque(i for i, d in enumerate(indeg) if d == 0)
            res = []
            while q:
                u = q.popleft()
                res.append(u)
                for v in graph[u]:
                    indeg[v] -= 1
                    if indeg[v] == 0:
                        q.append(v)
            return res if len(res) == len(graph) else []

        item_order = topo_sort(item_graph, item_indeg)
        if not item_order:
            return []
        group_order = topo_sort(group_graph, group_indeg)
        if not group_order:
            return []

        grouped_items = [[] for _ in range(m)]
        for item in item_order:
            grouped_items[group[item]].append(item)

        ans = []
        for g in group_order:
            ans.extend(grouped_items[g])
        return ans
