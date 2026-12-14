class Solution:
    def isAdditiveNumber(self, num: str) -> bool:
        n = len(num)
        for i in range(1, n // 2 + 1):
            if i > 1 and num[0] == '0':
                break
            for j in range(1, (n - i) // 2 + 1):
                if j > 1 and num[i] == '0':
                    break
                a, b = int(num[:i]), int(num[i:i + j])
                k = i + j
                while k < n:
                    c = a + b
                    s = str(c)
                    if not num.startswith(s, k):
                        break
                    k += len(s)
                    a, b = b, c
                if k == n:
                    return True
        return False
