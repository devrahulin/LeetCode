func addStrings(num1 string, num2 string) string {
    i, j, carry := len(num1)-1, len(num2)-1, 0
    var res []byte
    for i >= 0 || j >= 0 || carry > 0 {
        sum := carry
        if i >= 0 {
            sum += int(num1[i] - '0')
            i--
        }
        if j >= 0 {
            sum += int(num2[j] - '0')
            j--
        }
        res = append(res, byte('0'+sum%10))
        carry = sum / 10
    }
    for l, r := 0, len(res)-1; l < r; l, r = l+1, r-1 {
        res[l], res[r] = res[r], res[l]
    }
    return string(res)
}
