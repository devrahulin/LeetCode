import (
	"strconv"
	"strings"
)

func subdomainVisits(cpdomains []string) []string {
	counts := make(map[string]int)
	for _, entry := range cpdomains {
		sp := strings.IndexByte(entry, ' ')
		cnt, _ := strconv.Atoi(entry[:sp])
		dom := entry[sp+1:]
		for {
			counts[dom] += cnt
			dot := strings.IndexByte(dom, '.')
			if dot == -1 {
				break
			}
			dom = dom[dot+1:]
		}
	}
	res := make([]string, 0, len(counts))
	for dom, cnt := range counts {
		res = append(res, strconv.Itoa(cnt)+" "+dom)
	}
	return res
}
