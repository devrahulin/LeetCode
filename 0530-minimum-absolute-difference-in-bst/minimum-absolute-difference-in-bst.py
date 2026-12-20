class Solution:
    def getMinimumDifference(self, root) -> int:
        stack = []
        cur = root
        prev = None
        best = float('inf')
        while cur or stack:
            while cur:
                stack.append(cur)
                cur = cur.left
            cur = stack.pop()
            if prev is not None:
                diff = cur.val - prev
                if diff < best:
                    best = diff
            prev = cur.val
            cur = cur.right
        return best
