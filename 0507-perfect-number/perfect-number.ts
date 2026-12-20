function checkPerfectNumber(num: number): boolean {
    if (num <= 1) return false;
    let sum = 1;
    for (let d = 2; d * d <= num; d++) {
        if (num % d === 0) {
            sum += d;
            const pair = num / d;
            if (pair !== d) sum += pair;
        }
    }
    return sum === num;
}
