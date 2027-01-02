from collections import Counter

class Solution:
    def basicCalculatorIV(self, expression: str, evalvars: list[str], evalints: list[int]) -> list[str]:
        evalmap = dict(zip(evalvars, evalints))

        class Poly(Counter):
            def __add__(self, other):
                res = Poly(self)
                res.update(other)
                return res

            def __sub__(self, other):
                res = Poly(self)
                for k, v in other.items():
                    res[k] -= v
                return res

            def __mul__(self, other):
                res = Poly()
                for k1, v1 in self.items():
                    for k2, v2 in other.items():
                        key = tuple(sorted(k1 + k2))
                        res[key] += v1 * v2
                return res

            def evaluate(self):
                res = Poly()
                for k, v in self.items():
                    free = []
                    coeff = v
                    for var in k:
                        if var in evalmap:
                            coeff *= evalmap[var]
                        else:
                            free.append(var)
                    res[tuple(free)] += coeff
                return res

        def make(expr: str) -> Poly:
            if expr.isdigit():
                return Poly({(): int(expr)})
            return Poly({(expr,): 1})

        def combine(left: Poly, right: Poly, op: str) -> Poly:
            if op == '+':
                return left + right
            if op == '-':
                return left - right
            return left * right

        def parse(s: str) -> Poly:
            n = len(s)
            i = 0
            vals = []
            ops = []
            prec = {'+': 1, '-': 1, '*': 2}
            while i < n:
                ch = s[i]
                if ch == ' ':
                    i += 1
                elif ch == '(':
                    bal = 1
                    j = i + 1
                    while bal > 0:
                        if s[j] == '(':
                            bal += 1
                        elif s[j] == ')':
                            bal -= 1
                        j += 1
                    vals.append(parse(s[i + 1:j - 1]))
                    i = j
                elif ch in '+-*':
                    while ops and prec[ops[-1]] >= prec[ch]:
                        r = vals.pop()
                        l = vals.pop()
                        vals.append(combine(l, r, ops.pop()))
                    ops.append(ch)
                    i += 1
                else:
                    j = i
                    while j < n and s[j].isalnum():
                        j += 1
                    vals.append(make(s[i:j]))
                    i = j
            while ops:
                r = vals.pop()
                l = vals.pop()
                vals.append(combine(l, r, ops.pop()))
            return vals[0]

        poly = parse(expression).evaluate()
        terms = [(-len(k), k, v) for k, v in poly.items() if v != 0]
        terms.sort()
        return ['*'.join((str(v),) + k) for _, k, v in terms]
