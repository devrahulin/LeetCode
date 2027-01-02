class Solution:
    def reachingPoints(self, sx: int, sy: int, tx: int, ty: int) -> bool:
        while tx >= sx and ty >= sy:
            if tx == sx and ty == sy:
                return True
            if tx > ty:
                if ty > sy:
                    tx %= ty
                else:
                    return (tx - sx) % ty == 0
            elif ty > tx:
                if tx > sx:
                    ty %= tx
                else:
                    return (ty - sy) % tx == 0
            else:
                break
        return False
