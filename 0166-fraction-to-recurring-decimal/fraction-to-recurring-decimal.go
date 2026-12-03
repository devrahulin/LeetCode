func fractionToDecimal(numerator int, denominator int) string {
    if numerator == 0 {
        return "0"
    }
    var res []byte
    if (numerator < 0) != (denominator < 0) {
        res = append(res, '-')
    }
    n := int64(numerator)
    if n < 0 {
        n = -n
    }
    d := int64(denominator)
    if d < 0 {
        d = -d
    }

    appendInt := func(x int64) {
        if x == 0 {
            res = append(res, '0')
            return
        }
        var buf [20]byte
        i := 0
        for x > 0 {
            buf[i] = byte('0' + x%10)
            x /= 10
            i++
        }
        for i > 0 {
            i--
            res = append(res, buf[i])
        }
    }

    appendInt(n / d)
    rem := n % d
    if rem == 0 {
        return string(res)
    }
    res = append(res, '.')
    seen := make(map[int64]int)
    for rem != 0 {
        if pos, ok := seen[rem]; ok {
            out := make([]byte, 0, len(res)+2)
            out = append(out, res[:pos]...)
            out = append(out, '(')
            out = append(out, res[pos:]...)
            out = append(out, ')')
            return string(out)
        }
        seen[rem] = len(res)
        rem *= 10
        res = append(res, byte('0'+rem/d))
        rem %= d
    }
    return string(res)
}
