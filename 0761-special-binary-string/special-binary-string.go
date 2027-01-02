import (
	"sort"
	"strings"
)

func makeLargestSpecial(s string) string {
	var parts []string
	count, start := 0, 0
	for i := 0; i < len(s); i++ {
		if s[i] == '1' {
			count++
		} else {
			count--
		}
		if count == 0 {
			inner := makeLargestSpecial(s[start+1 : i])
			parts = append(parts, "1"+inner+"0")
			start = i + 1
		}
	}
	sort.Slice(parts, func(i, j int) bool {
		return parts[i] > parts[j]
	})
	return strings.Join(parts, "")
}
