import "sort"

func findItinerary(tickets [][]string) []string {
    adj := make(map[string][]string)
    for _, t := range tickets {
        adj[t[0]] = append(adj[t[0]], t[1])
    }
    for k := range adj {
        sort.Sort(sort.Reverse(sort.StringSlice(adj[k])))
    }
    var route []string
    stack := []string{"JFK"}
    for len(stack) > 0 {
        u := stack[len(stack)-1]
        if len(adj[u]) > 0 {
            nxt := adj[u][len(adj[u])-1]
            adj[u] = adj[u][:len(adj[u])-1]
            stack = append(stack, nxt)
        } else {
            route = append(route, u)
            stack = stack[:len(stack)-1]
        }
    }
    for l, r := 0, len(route)-1; l < r; l, r = l+1, r-1 {
        route[l], route[r] = route[r], route[l]
    }
    return route
}
