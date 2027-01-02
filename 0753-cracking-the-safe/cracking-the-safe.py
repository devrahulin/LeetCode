class Solution:
    def crackSafe(self, n: int, k: int) -> str:
        seen = set()
        ans = []

        def dfs(node: str) -> None:
            for x in range(k):
                ch = str(x)
                edge = node + ch
                if edge not in seen:
                    seen.add(edge)
                    dfs(edge[1:])
                    ans.append(ch)

        start = "0" * (n - 1)
        dfs(start)
        return "".join(ans) + start
