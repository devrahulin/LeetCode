from collections import deque

class Solution:
    def widthOfBinaryTree(self, root: 'TreeNode') -> int:
        if not root:
            return 0
        q = deque([(root, 0)])
        best = 0
        while q:
            base = q[0][1]
            last = q[-1][1]
            if last - base + 1 > best:
                best = last - base + 1
            for _ in range(len(q)):
                node, idx = q.popleft()
                norm = idx - base
                if node.left:
                    q.append((node.left, norm * 2))
                if node.right:
                    q.append((node.right, norm * 2 + 1))
        return best
