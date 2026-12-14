class Solution {
    private static final String[] BELOW_20 = {"", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"};
    private static final String[] TENS = {"", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"};
    private static final String[] THOUSANDS = {"", "Thousand", "Million", "Billion"};

    public String numberToWords(int num) {
        if (num == 0) return "Zero";
        StringBuilder res = new StringBuilder();
        int i = 0;
        while (num > 0) {
            if (num % 1000 != 0) {
                StringBuilder tmp = new StringBuilder();
                helper(num % 1000, tmp);
                tmp.append(THOUSANDS[i]).append(" ");
                res.insert(0, tmp);
            }
            num /= 1000;
            i++;
        }
        return res.toString().trim();
    }

    private void helper(int n, StringBuilder sb) {
        if (n == 0) return;
        if (n < 20) sb.append(BELOW_20[n]).append(" ");
        else if (n < 100) {
            sb.append(TENS[n / 10]).append(" ");
            helper(n % 10, sb);
        } else {
            sb.append(BELOW_20[n / 100]).append(" Hundred ");
            helper(n % 100, sb);
        }
    }
}
