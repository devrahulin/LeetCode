import (
    "strconv"
    "strings"
)

func validIPAddress(queryIP string) string {
    if strings.Contains(queryIP, ".") {
        parts := strings.Split(queryIP, ".")
        if len(parts) != 4 {
            return "Neither"
        }
        for _, p := range parts {
            if len(p) == 0 || len(p) > 3 {
                return "Neither"
            }
            if len(p) > 1 && p[0] == '0' {
                return "Neither"
            }
            for i := 0; i < len(p); i++ {
                if p[i] < '0' || p[i] > '9' {
                    return "Neither"
                }
            }
            v, err := strconv.Atoi(p)
            if err != nil || v > 255 {
                return "Neither"
            }
        }
        return "IPv4"
    }
    if strings.Contains(queryIP, ":") {
        parts := strings.Split(queryIP, ":")
        if len(parts) != 8 {
            return "Neither"
        }
        for _, p := range parts {
            if len(p) == 0 || len(p) > 4 {
                return "Neither"
            }
            for i := 0; i < len(p); i++ {
                c := p[i]
                isHex := (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f') || (c >= 'A' && c <= 'F')
                if !isHex {
                    return "Neither"
                }
            }
        }
        return "IPv6"
    }
    return "Neither"
}
