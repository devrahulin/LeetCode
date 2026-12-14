func diffWaysToCompute(expression string) []int {
    memo := make(map[string][]int)
    var dfs func(string) []int
    dfs = func(expr string) []int {
        if res, ok := memo[expr]; ok {
            return res
        }
        var res []int
        for i := 0; i < len(expr); i++ {
            c := expr[i]
            if c == '+' || c == '-' || c == '*' {
                left := dfs(expr[:i])
                right := dfs(expr[i+1:])
                for _, l := range left {
                    for _, r := range right {
                        if c == '+' {
                            res = append(res, l+r)
                        } else if c == '-' {
                            res = append(res, l-r)
                        } else {
                            res = append(res, l*r)
                        }
                    }
                }
            }
        }
        if len(res) == 0 {
            val := 0
            for i := 0; i < len(expr); i++ {
                val = val*10 + int(expr[i]-'0')
            }
            res = append(res, val)
        }
        memo[expr] = res
        return res
    }
    return dfs(expression)
}
