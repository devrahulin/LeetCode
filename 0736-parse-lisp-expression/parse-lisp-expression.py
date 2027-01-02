class Solution:
    def evaluate(self, expression: str) -> int:
        def parse_tokens(s: str) -> list[str]:
            tokens = []
            buf = []
            bal = 0
            for ch in s:
                if ch == '(':
                    bal += 1
                elif ch == ')':
                    bal -= 1
                if ch == ' ' and bal == 0:
                    tokens.append(''.join(buf))
                    buf = []
                else:
                    buf.append(ch)
            if buf:
                tokens.append(''.join(buf))
            return tokens

        def eval_expr(expr: str, scope: dict[str, int]) -> int:
            if expr[0] != '(':
                if expr[0].isdigit() or expr[0] == '-':
                    return int(expr)
                return scope[expr]
            inner = expr[1:-1]
            tokens = parse_tokens(inner)
            op = tokens[0]
            if op == 'add':
                return eval_expr(tokens[1], scope) + eval_expr(tokens[2], scope)
            if op == 'mult':
                return eval_expr(tokens[1], scope) * eval_expr(tokens[2], scope)
            new_scope = dict(scope)
            for i in range(1, len(tokens) - 1, 2):
                new_scope[tokens[i]] = eval_expr(tokens[i + 1], new_scope)
            return eval_expr(tokens[-1], new_scope)

        return eval_expr(expression, {})
