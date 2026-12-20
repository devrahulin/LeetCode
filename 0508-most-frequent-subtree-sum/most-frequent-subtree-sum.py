from collections import Counter

class Solution:
    def findFrequentTreeSum(self, root) -> list[int]:
        if not root:
            return []
        cnt = Counter()
        def dfs(node) -> int:
            if not node:
                return 0
            s = node.val + dfs(node.left) + dfs(node.right)
            cnt[s] += 1
            return s
        dfs(root)
        mx = max(cnt.values())
        return [s for s, c in cnt.items() if c == mx]
