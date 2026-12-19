func findWords(words []string) []string {
    rows := [26]int{}
    for _, c := range "qwertyuiop" {
        rows[c-'a'] = 0
    }
    for _, c := range "asdfghjkl" {
        rows[c-'a'] = 1
    }
    for _, c := range "zxcvbnm" {
        rows[c-'a'] = 2
    }

    toLower := func(b byte) byte {
        if b >= 'A' && b <= 'Z' {
            return b + ('a' - 'A')
        }
        return b
    }

    var res []string
    for _, w := range words {
        if len(w) == 0 {
            continue
        }
        r := rows[toLower(w[0])-'a']
        ok := true
        for i := 1; i < len(w); i++ {
            if rows[toLower(w[i])-'a'] != r {
                ok = false
                break
            }
        }
        if ok {
            res = append(res, w)
        }
    }
    return res
}
