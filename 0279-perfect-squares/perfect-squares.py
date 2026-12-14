from collections import deque

class Solution:
    def numSquares(self, n: int) -> int:
        squares = [i * i for i in range(1, int(n ** 0.5) + 1)]
        q = deque([(n, 0)])
        visited = {n}
        while q:
            rem, steps = q.popleft()
            for sq in squares:
                nxt = rem - sq
                if nxt == 0:
                    return steps + 1
                if nxt < 0:
                    break
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, steps + 1))
        return n
