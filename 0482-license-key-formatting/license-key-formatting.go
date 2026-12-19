func licenseKeyFormatting(s string, k int) string {
    res := make([]byte, 0, len(s)+len(s)/k+1)
    cnt := 0
    for i := len(s) - 1; i >= 0; i-- {
        c := s[i]
        if c == '-' {
            continue
        }
        if c >= 'a' && c <= 'z' {
            c -= 'a' - 'A'
        }
        if cnt == k {
            res = append(res, '-')
            cnt = 0
        }
        res = append(res, c)
        cnt++
    }
    for l, r := 0, len(res)-1; l < r; l, r = l+1, r-1 {
        res[l], res[r] = res[r], res[l]
    }
    return string(res)
}
