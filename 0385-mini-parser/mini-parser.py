class Solution:
    def deserialize(self, s: str) -> NestedInteger:
        if s[0] != '[':
            return NestedInteger(int(s))
        stack = []
        num = None
        sign = 1
        for ch in s:
            if ch == '[':
                stack.append(NestedInteger())
            elif ch == '-':
                sign = -1
            elif ch.isdigit():
                num = (num or 0) * 10 + int(ch)
            elif ch in (',', ']'):
                if num is not None:
                    stack[-1].add(NestedInteger(sign * num))
                    num = None
                    sign = 1
                if ch == ']' and len(stack) > 1:
                    ni = stack.pop()
                    stack[-1].add(ni)
        return stack[0]
